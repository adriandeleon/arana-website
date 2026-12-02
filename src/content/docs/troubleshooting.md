---
title: Troubleshooting
description: The status bar and the Message Log, the Debug Log, and reporting a problem.
category: Help
order: 10
---

## The status bar and the Message Log

The status bar's left side says what just happened, with errors in red and warnings in amber. Click it, or
choose `cmd:view.messageLog`, to see every message of this session, newest first, with a filter.
`cmd:messageLog.copy` copies them.

![The Message Log](/screenshots/message-log.png)

## The Debug Log

`cmd:help.debugLog` shows the session log in a window of its own: refresh it, find in it
(`cmd:debugLog.find`), copy it or export it to a file. An unexpected error ends up here, with the details a
bug report needs.

## Reporting a problem

`cmd:help.reportProblem` builds a report from the version, your settings and the end of the log, takes out home
paths, user names, e-mail addresses, credentials and tokens, and shows it to you to read and edit. **Open
GitHub Issue** copies it and opens a prefilled issue in your browser: nothing is sent until you submit it.

When Arana won't start, `arana --report` in a terminal does the same without the window: it writes
`arana-problem-report.txt` in the current folder and opens the issue page.

`cmd:help.copyDetails` copies just the version, Java, the system and the config folder, for a question.
