// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import pagefind from "astro-pagefind";
import { site, base, href } from "./src/lib/site.ts";
import { readFileSync } from "node:fs";

// Arana's commands (scripts/gen-from-app.mjs). A docs page names a command as inline code `cmd:<id>`, and
// this writes out its title and key from the app's own registry, so a page can never quote a stale chord;
// an id that doesn't exist fails the build (DOCS-04; scripts/check-docs.mjs checks the rest).
const commands = new Map(
  JSON.parse(readFileSync(new URL("./src/lib/commands.json", import.meta.url), "utf8")).commandGroups.flatMap((g) =>
    g.commands.map((c) => [c.id, c]),
  ),
);

// A screenshot in Markdown, ![alt](/screenshots/<name>.png), is the real window in both themes: it becomes
// <name>-light and <name>-dark (WebP, which scripts/gen-images.mjs makes beside each PNG), and the theme
// picker shows the one that matches (Layout.astro's .shot-light / .shot-dark).
function rehypeScreenshots() {
  return (tree) => {
    const visit = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        const src = child.type === "element" && child.tagName === "img" ? child.properties?.src : null;
        const m = typeof src === "string" ? src.match(/^\/screenshots\/([a-z0-9-]+)\.png$/) : null;
        if (!m) {
          visit(child);
          return child;
        }
        const img = (theme, alt) => ({
          type: "element",
          tagName: "img",
          properties: {
            src: `/screenshots/${m[1]}-${theme}.webp`,
            alt,
            className: [`shot-${theme}`],
            loading: "lazy",
            width: 1360,
            height: 864,
          },
          children: [],
        });
        const alt = child.properties.alt ?? "";
        return {
          type: "element",
          tagName: "span",
          properties: { className: ["shot"] },
          children: [img("light", alt), img("dark", "")],
        };
      });
    };
    visit(tree);
  };
}

function rehypeCommands() {
  const text = (value) => ({ type: "text", value });
  const el = (tagName, properties, children) => ({ type: "element", tagName, properties, children });
  return (tree, file) => {
    const visit = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        const only = child.type === "element" && child.tagName === "code" && child.children?.length === 1
          ? child.children[0] : null;
        if (!only || only.type !== "text" || !only.value.startsWith("cmd:")) {
          visit(child);
          return child;
        }
        const id = only.value.slice(4);
        const cmd = commands.get(id);
        if (!cmd) throw new Error(`${file.path ?? "a docs page"}: no Arana command "${id}"`);
        const kids = [el("strong", {}, [text(cmd.title)])];
        const pc = cmd.keys.cua[0];
        if (pc) {
          kids.push(text(" ("));
          kids.push(el("kbd", { "data-mac": cmd.keys.mac[0] ?? pc }, [text(pc)]));
          kids.push(text(")"));
        }
        return el("span", { className: ["cmd"], title: cmd.description }, kids);
      });
    };
    visit(tree);
  };
}

// Served at GitHub Pages' project address for now (src/lib/site.ts), so everything lives under
// `base`. Templates build links with href(); Markdown is authored with plain root-relative links
// ("/docs/environments", "/keybindings") and this rewrites them under `base` at build time, so content
// never names the base and moving to a domain changes one file.
function rehypeBaseLinks() {
  return (tree) => {
    const rewrite = (node) => {
      if (node.type === "element" && node.properties) {
        for (const attr of ["href", "src"]) {
          const v = node.properties[attr];
          if (typeof v === "string" && v.startsWith("/") && !v.startsWith("//") && !v.startsWith(base + "/"))
            node.properties[attr] = href(v);
        }
      }
      if (node.children) for (const c of node.children) rewrite(c);
    };
    rewrite(tree);
  };
}

//
// The docs are versioned (DOCS-03): pages live under /docs/v-<version>/ (src/lib/site.ts docsBase, from the
// generated version.ts), and href() puts every /docs path there, so Markdown and templates write plain /docs
// links and a version bump regenerates one file. The unversioned /docs/... paths redirect to the version
// (src/pages/docs/index.astro, [...slug].astro). Only the current version is built; an archive of older
// versions, as Editora's site keeps, waits for Arana's first release.
export default defineConfig({
  site,
  base,
  markdown: {
    rehypePlugins: [rehypeScreenshots, rehypeCommands, rehypeBaseLinks],
  },
  // pagefind() runs the Pagefind indexer inside `astro build` (so it works however CI invokes the
  // build) and serves the index in `astro dev`.
  // The sitemap lists the pages, not the redirects from the unversioned /docs/... paths (DOCS-03).
  integrations: [
    sitemap({ filter: (page) => !/\/docs\/(?!v-)/.test(new URL(page).pathname) }),
    pagefind(),
  ],
});
