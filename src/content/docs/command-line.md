---
title: Command line
description: Start Arana on a folder, and run .http files from a terminal or CI with arana http.
category: Running
order: 40
---

## Starting the app

```bash
arana ~/my-api            # open a folder; with none, the last one
arana a.http b.http       # open their folder, with a.http's first request open
arana --no-session        # start without reopening the last folder and request
arana --new-instance ~/b  # a second window, instead of handing the folder to the one running
arana --version
arana --report            # write a problem report here and open a prefilled GitHub issue, without the app
```

With Arana already running, `arana ~/my-api` hands the folder to the open window and exits. `--config-dir DIR`
(or `ARANA_CONFIG_DIR`) keeps the settings in another folder, and `--dev` in `~/.arana-dev`.

On Windows the installer puts two programs side by side: `Arana.exe` starts the window, and `arana-cli.exe`
runs the same commands with a console, so `arana-cli --help` and `arana-cli http …` print in the terminal you
typed them in.

## Running requests: `arana http`

`arana http` runs every request of each file, in order, as [Run All](/docs/run-all) does, and prints what
happened. It is the same runner as `editora http`, with the same options, output and exit codes, so it works
in CI as it does on your machine.

```bash
arana http -e dev api.http                  # with the dev environment
arana http -e dev -r ci-report api.http     # and a JUnit report in ci-report/report.xml
arana http -V base_url=http://localhost:9000 api.http
```

| Option | |
|---|---|
| `-e, --env <name>` | the environment, from the env files |
| `--env-file`, `--private-env-file` | other env files than `http-client.env.json` and `http-client.private.env.json` |
| `-V, --env-variables <name=value>` | a variable over the env files (repeatable); `-P` the same, masked in the output |
| `-L, --log-level <level>` | `BASIC` (the default), `HEADERS`, or `VERBOSE` (bodies too) |
| `-r, --report[=<dir>]` | a JUnit XML report in `<dir>/report.xml` (default `reports`) |
| `--no-scripts` | don't run JavaScript handlers or pre-request scripts |
| `--node <path>` | the Node.js to run them with |

On the command line, secrets (`$processEnv`, `$env`, `$dotenv`) are read and scripts run without asking:
running the command is the consent.

The exit status is `0` when every request got a response and every test passed, `1` when one didn't, and `2`
for a usage error.
