---
title: Files and folders
description: Where Arana keeps its settings, its log and the response history, and the one request it makes of its own.
category: Reference
order: 10
---

## Your files

Arana reads and writes only what you open: your `.http` files, the `http-client.env.json` and
`http-client.private.env.json` beside them, and the files a request names (a body sent from a file, a
response saved with `>>`). It never adds a file of its own to your folder.

## The config folder

Arana's own state is in `~/.arana`, or in the folder `--config-dir <dir>`, `ARANA_CONFIG_DIR` or `--dev`
(`~/.arana-dev`) names:

| File | What it holds |
|---|---|
| `settings.json` | what you choose in Settings, and the trusted folders |
| `session.json` | where the window was and how big, whether it was maximized and the sidebar shown, the last folder and request, the recent folders, and the environment chosen for a file that has no history yet |
| `arana-session.log` | this run's log, which Help → Debug Log shows and a problem report includes; the previous run's is `arana-session.prev.log` |

Earlier development builds of Arana kept both in one `state.json`; the first start divides it into the two and keeps it as
`state.json.split.bak`.

One Arana runs per config folder: starting it again hands the folder to the open window. Two config folders
are two independent Aranas. A second one started on the same folder with `--new-instance` warns that the
settings each saves may overwrite the other's.

## The response history

Shared with Editora by default, in `~/.editora/http-history/` (or `$EDITORA_CONFIG_DIR`); see
[History](/docs/history). Turn the sharing off and it moves into the config folder.

## What Arana sends on its own

Only the update check: once a day, a few seconds after it starts, Arana asks GitHub's API for the latest
release of Arana, and nothing else. It never downloads or installs anything itself. Settings → Updates turns
the check off.
