#!/usr/bin/env node
// Fails the build when a docs page quotes a command or a key that Arana doesn't have (Pauta DOCS-04):
//
//   - `cmd:<id>` names a command that is not in src/lib/commands.json;
//   - a chord written by hand as inline code or <kbd> (`Ctrl+Shift+E`, `C-x C-s`, `Cmd+K`) is bound to no
//     command in the keymap it belongs to (CUA, macOS or Emacs), and is not one of the keys a control
//     handles itself (KEYS_OF_CONTROLS below).
//
// The generated pages (pauta.md, whats-new.md) are the app's own words and are not checked.
//
//   node scripts/check-docs.mjs            (or: npm run check:docs; `npm run build` runs it first)
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { commandGroups } = JSON.parse(readFileSync(join(root, "src/lib/commands.json"), "utf8"));
const commands = new Map(commandGroups.flatMap((g) => g.commands.map((c) => [c.id, c])));

// The CUA notation's chords from every keymap written in it (CUA and the editors' keymaps, KBD-10).
const bound = { cua: new Set(), mac: new Set(), emacs: new Set() };
for (const c of commands.values()) {
  for (const [keymap, chords] of Object.entries(c.keys)) {
    chords.forEach((x) => (keymap === "mac" || keymap === "emacs" ? bound[keymap] : bound.cua).add(x));
  }
}

// Keys the window's controls handle themselves, not through a command: moving in a list or a form, the
// find bar's next and previous match while it has focus, closing a popup, F10 opening the menu bar, and the
// palette's own: Ctrl+Home and Ctrl+End to its ends, and its help key (the first of Ctrl+H, F1 and Shift+F1 the
// keymap leaves free).
const KEYS_OF_CONTROLS = new Set([
  "Esc", "Enter", "Shift+Enter", "Tab", "Shift+Tab", "Space", "Delete", "Up", "Down", "Left", "Right",
  "Home", "End", "Page Up", "Page Down", "F10", "Ctrl+Home", "Ctrl+End", "Shift+F1", "Ctrl+N", "Ctrl+J", "Ctrl+P", "Ctrl+K", "C-n", "C-p", "C-g",
]);

const chordLike = /^(?:(?:Ctrl|Alt|Shift|Cmd|Option)\+\S+|F\d{1,2}|(?:[CMS]-\S+)(?: [CMS]-\S+)*)$/;
const keymapOf = (chord) => (/^[CMS]-/.test(chord) ? "emacs" : /\bCmd\+|Option\+/.test(chord) ? "mac" : "cua");

const GENERATED = new Set(["pauta.md", "whats-new.md"]);
const dir = join(root, "src/content/docs");
const problems = [];
for (const file of readdirSync(dir).filter((f) => f.endsWith(".md") && !GENERATED.has(f))) {
  const text = readFileSync(join(dir, file), "utf8");
  // Fenced blocks are .http and shell examples, not prose.
  const prose = text.replace(/^```[\s\S]*?^```/gm, "");
  const quoted = [
    ...[...prose.matchAll(/`([^`\n]+)`/g)].map((m) => m[1]),
    ...[...prose.matchAll(/<kbd>([^<]+)<\/kbd>/g)].map((m) => m[1]),
  ];
  for (const q of quoted) {
    if (q.startsWith("cmd:")) {
      if (!commands.has(q.slice(4))) problems.push(`${file}: no command "${q.slice(4)}"`);
      continue;
    }
    if (!chordLike.test(q) || KEYS_OF_CONTROLS.has(q)) continue;
    const map = keymapOf(q);
    // The first key of a sequence (C-x of C-x C-s) is quoted on its own when the docs explain sequences.
    const prefix = [...bound[map]].some((b) => b.startsWith(q + " "));
    if (!bound[map].has(q) && !prefix) problems.push(`${file}: "${q}" is bound to no command in the ${map} keymap`);
  }
}

if (problems.length) {
  console.error(`Docs check failed:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`Docs check: every command and key the docs quote exists (${commands.size} commands).`);
