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
| `state.json` | your settings, the last folder, the trusted folders, the window's layout, and the environment chosen for a file that has no history yet |
| `arana-session.log` | this run's log, which Help → Debug Log shows and a problem report includes; the previous run's is `arana-session.prev.log` |

One Arana runs per config folder: starting it again hands the folder to the open window. Two config folders
are two independent Aranas.

## The response history

Shared with Editora by default, in `~/.editora/http-history/` (or `$EDITORA_CONFIG_DIR`); see
[History](/docs/history). Turn the sharing off and it moves into the config folder.

## What Arana sends on its own

Only the update check: once a day, a few seconds after it starts, Arana asks GitHub's API for the latest
release of Arana, and nothing else. It never downloads or installs anything itself. Settings → Updates turns
the check off.
