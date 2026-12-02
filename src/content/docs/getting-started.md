---
title: Getting started
description: Install Arana, open a folder of .http files, choose an environment and send your first request.
category: Getting started
order: 2
---

## Install

Each [release](https://github.com/adriandeleon/arana/releases) has an installer for every system, with its
own Java runtime inside, so there is nothing else to install:

| System | Download |
|---|---|
| macOS (Apple Silicon, Intel) | the `.dmg` (`macos-arm64` or `macos-x64`): open it and drag Arana to Applications |
| Windows | the `windows-x64` `.msi`; it installs for your user, without administrator rights |
| Linux (x64, arm64) | the `.deb` (`sudo apt install ./Arana-*.deb`) or the `.rpm` (`sudo dnf install ./Arana-*.rpm`); without root, the `.AppImage` runs as it is (`chmod +x` it first), and the `.tar.gz` unpacks to a folder whose `bin/Arana` starts the app |

Every download has a SHA-256 checksum in `checksums_sha256.txt` and a build provenance attestation you can
check with `gh attestation verify <file> --repo adriandeleon/arana`. The Linux files are signed too; see the
release notes.

Arana has no release yet. Until 0.1.0 is out, run it from source: install JDK 25, clone the
[repository](https://github.com/adriandeleon/arana), and run `./arana` in it.

## Open a folder

The first time, Arana opens with an empty window that says what to do. Open a folder of `.http` files with
`cmd:folder.open`, or start a new file in one with `cmd:file.new`. From then on Arana reopens the last folder.
You can also name the folder when you start it: `arana ~/my-api`.

The sidebar lists every `.http` (and `.rest`) file in the folder and the requests in each. Move through it
with the arrow keys; `Enter` opens a request.

## Choose an environment

If the folder has an `http-client.env.json`, the environments in it (`dev`, `staging`, …) are in the menu at
the top right. Pick one with `cmd:env.choose`. A request's `{{base_url}}` and other variables take their
values from it. See [Environments](/docs/environments).

## Send

`cmd:request.send` sends the open request. The response shows on the right: the status, the time and the
size at the top, then its body, headers, test results, the request as it was sent, and any notes.
`cmd:request.cancel` stops a request that is taking too long.

![A response: the status, the time and the highlighted JSON body](/screenshots/window.png)

## What next

- Press `cmd:palette.show` and type: commands, requests and environments are all in one list.
- `cmd:request.new` adds a request to the file; the form writes its `### Title` and request line.
- `cmd:request.runAll` runs every request in the file, in order, with its tests: see [Run All](/docs/run-all).
- `cmd:help.shortcuts` lists every command with its key.
