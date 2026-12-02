---
title: History
description: The last responses of each .http file, shared with Editora, and what is never saved.
category: Running
order: 30
---

Arana keeps the last 10 responses of each `.http` file. Opening a request shows its last saved response, and
`cmd:history.show` lists them all, newest first, with the status, the time, the environment and how long it
took; `Enter` shows one.

![A file's history: each response with its status, when it came, the environment and the time it took](/screenshots/history.png)

## Shared with Editora

By default the history lives in Editora's files (`~/.editora/http-history/`, or `$EDITORA_CONFIG_DIR`), so
what you send in either app shows up in both, with the environment chosen for each file. Saving takes a file
lock and merges with what is on disk, so neither app drops the other's entries; a history file written by a
newer Editora is read but never overwritten.

Settings → History turns the sharing off (`cmd:history.share`), which moves the history into Arana's own
config folder.

## What is never saved

Credential headers such as `Authorization` and the values of `$env` and `$dotenv` secrets are
masked before anything is saved. A request with `# @no-log` (Options → *Keep out of the response history*) is
never saved at all.

`cmd:history.clear` clears the open file's history, in Editora too, after asking.
