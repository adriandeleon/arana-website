# Arana website

The website and user documentation of [Arana](https://github.com/adriandeleon/arana), a keyboard-first desktop
HTTP client for `.http` files, compatible with Editora. Live at
**[adriandeleon.github.io/arana-website](https://adriandeleon.github.io/arana-website/)**.

Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/pages.yml` on every
push to `master`. The stack and the layout are [Torrenta's site](https://github.com/adriandeleon/torrenta-website)'s
(itself [Editora's](https://github.com/adriandeleon/editora-website), ported): the Pagefind search, the docs
layout, the page index; Arana's own home page, docs and palettes (Caret & Ink Light and Dark, the app's themes).

Arana is built with the help of AI coding tools.

## Develop

```bash
npm install
npm run dev       # http://localhost:4321/arana-website/
npm run build     # the docs check, the images, then the production build to dist/
npm run preview   # serve the build (site search only works here, after a build)
```

Because GitHub Pages serves a project site under `/arana-website/`, the site has an Astro `base`
(`src/lib/site.ts`). Templates build every internal link and asset with `href()`; Markdown uses plain
root-relative links (`/docs/environments`) and a rehype plugin in `astro.config.mjs` puts them under the base.
Moving to a domain: `site` and `base` in `src/lib/site.ts`, the host in a new `public/CNAME` and in
`public/robots.txt`, the social cards (`scripts/gen-images.mjs --force`), and the custom domain under the
repository's Settings → Pages.

## Content

The docs are Markdown in `src/content/docs/`, each with a `category` and an `order` in its frontmatter
(Pauta DOCS-02); the sidebar follows. `introduction` is the version's landing page.

**Versioned docs** (DOCS-03): every docs page lives under `/docs/v-<version>/` (for example
`/docs/v-0.1.0/history/`), where `<version>` is the app's, from the generated `src/lib/version.ts`; each command has
a page at `/docs/v-<version>/commands/<id>/`, which the app's palette opens with its help key (PAL-08). The app
builds the same address from its own version without `-SNAPSHOT` (`AppInfo.DOCUMENTATION`). Pages and Markdown
write plain `/docs/...` links and `href()` puts them at the version, so a bump regenerates one file; the unversioned
`/docs/...` paths redirect there and stay out of the sitemap. Only the current version is built: an archive of
older ones, as Editora's site keeps, waits for Arana's first release.

- **Naming a command:** write `` `cmd:request.send` ``. The build writes out the command's title and its key
  from the app's own registry, so a page never quotes a stale chord, and an id that doesn't exist fails the
  build.
- **Quoting a key by hand** (`` `Ctrl+Shift+E` ``, `` `C-x C-s` ``) is checked too: `npm run check:docs`, which
  the build runs first, fails on a chord no command has (DOCS-04).
- **Screenshots:** `![alt](/screenshots/<name>.png)` shows `<name>-light` or `<name>-dark` with the site's
  theme. They come from the real window: Arana's smoke tour (`-Darana.tour=<dir>`, with `{"theme":"dark"}` in
  a fresh config folder's `state.json` for the dark set), copied into `public/screenshots/`. `gen-images.mjs`
  makes a WebP beside each PNG.

## Generated from the app

`npm run gen` (`scripts/gen-from-app.mjs`) reads a checkout of Arana (`ARANA_DIR`, default `../arana`) and
writes, for committing:

| Output | From |
|---|---|
| `src/lib/version.ts` | `pom.xml` (the version without `-SNAPSHOT`, the Pauta edition) and `CHANGELOG.md` (released or not) |
| `src/lib/commands.json` | the command registrations, `messages.properties` and the CUA, macOS and Emacs keymaps: the keybindings page and every `cmd:` |
| `src/content/docs/pauta.md` | `pauta.json`: the Pauta conformance page (PAUTA-13, PAUTA-14) |
| `src/content/docs/whats-new.md` | `CHANGELOG.md` |

Run it after a command, a key, a catalog title, an exception or a changelog entry changes in the app.
