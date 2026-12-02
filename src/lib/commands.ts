// Arana's commands, as scripts/gen-from-app.mjs generated them into commands.json from the app's
// registrations, its message catalog and its keymaps. Re-run that script; never edit the JSON by hand.
import data from "./commands.json";

/** A command's keys in each keymap Arana ships: CUA, its macOS variant, Emacs, IntelliJ, VS Code and Sublime Text. */
export type Keys = {
  cua: string[];
  mac: string[];
  emacs: string[];
  intellij: string[];
  vscode: string[];
  sublime: string[];
};
export type Cmd = { id: string; title: string; description: string; keys: Keys };
export type CmdGroup = { title: string; commands: Cmd[] };

export const commandGroups: CmdGroup[] = data.commandGroups;

const byId = new Map(commandGroups.flatMap((g) => g.commands.map((c) => [c.id, c] as const)));

/** The command with this id; a page that names one that doesn't exist fails the build. */
export function command(id: string): Cmd {
  const c = byId.get(id);
  if (!c) throw new Error(`No Arana command "${id}" (src/lib/commands.json)`);
  return c;
}
