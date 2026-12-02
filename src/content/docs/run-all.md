---
title: Run All
description: Run every request in a .http file, in order, with its checks, and read the results in one list.
category: Running
order: 20
---

`cmd:request.runAll` runs every request in the open file, from top to bottom, the way `arana http` runs it
from the command line: one cookie jar for the file, so a login carries over, and each request can use the
responses before it (`{{login.response.body.$.token}}`). Each request's checks and handlers run after its
response.

While it runs, the response pane shows which request it is on; `cmd:request.cancel` stops it. Then the pane
lists every request with its status, its tests and its time, and the title says how many passed. A request
fails when it gets no response or one of its tests fails.

![Run All's results: every request with its status, its tests and its time](/screenshots/run-all.png)

`Enter` on a row shows that request's response; `cmd:response.backToRunAll` returns to the list.

Secrets and scripts ask first, as a single send does (see [Scripts and secrets](/docs/scripts-and-secrets)).
