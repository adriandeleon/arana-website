// Where the site is served: GitHub Pages' project address, https://adriandeleon.github.io/arana-website/,
// so every page lives under `base`. Moving to a domain: set `site` to it, `base` to "/", put the host in
// public/CNAME and in public/robots.txt, regenerate the social cards (scripts/gen-images.mjs --force), and
// set the custom domain under the repository's Settings → Pages.
export const site = "https://adriandeleon.github.io";
export const base = "/arana-website";

import { version } from "./version";

/**
 * Where this version's docs live (DOCS-03): /docs/v-<version>/, the pom's version without -SNAPSHOT, which the
 * app builds the same way, so a release opens its own docs. The unversioned /docs/... paths redirect here.
 */
export const docsBase = `/docs/v-${version}`;

/** A docs path as written ("/docs", "/docs/history#x") at this version's address; anything else unchanged. */
export function versioned(path: string): string {
  const m = /^\/docs(?=$|[/#?])(?!\/v-)(.*)$/.exec(path);
  return m ? `${docsBase}${m[1]}` : path;
}

/**
 * A root-relative path ("/docs/environments", "/#features", "og/docs.png") as it is served under
 * `base`. Every internal link and asset in a template goes through this; links in Markdown are
 * rewritten the same way at build time (astro.config.mjs). External URLs pass through unchanged.
 */
export function href(path: string): string {
  if (/^[a-z]+:/i.test(path) || path.startsWith("//")) return path;
  const joined = `${base}/${versioned(path.startsWith("/") ? path : `/${path}`).replace(/^\/+/, "")}`;
  return joined.replace(/\/{2,}/g, "/");
}
