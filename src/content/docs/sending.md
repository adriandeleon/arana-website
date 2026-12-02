---
title: Sending and responses
description: Send and cancel a request, read its response, find in it, save it and copy it as cURL.
category: Running
order: 10
---

`cmd:request.send` sends the open request (so does `Space` on it in the sidebar). While it runs, the button
reads Cancel and `cmd:request.cancel` stops it.

## The response

The top line has the status (green for success, amber for a client error such as 404, red for a server
error or a request that failed), how long it took,
the size and the protocol. Below it, five tabs:

| Tab | Key | |
|---|---|---|
| Body | `cmd:response.tab.body` | the body: JSON, XML and HTML highlighted, with line numbers; an image or another binary body is summarised |
| Headers | `cmd:response.tab.headers` | the response headers |
| Tests | `cmd:response.tab.tests` | the result of each `# @assert` check and each `client.test` |
| Request | `cmd:response.tab.request` | the request as it was sent, variables filled in, and where a redirect ended |
| Notes | `cmd:response.tab.notes` | what Arana noticed: a variable sent empty, a redirect, a script that didn't run |

Settings → Appearance turns line wrap and line numbers on or off, also `cmd:view.wrapResponse` and
`cmd:view.lineNumbers` from the palette.

## Find

`cmd:find.show` opens a find bar above the text you are in: the response body, the request body, a script or
the Source tab. `cmd:find.next` and `cmd:find.previous` move between matches; `Enter` and `Shift+Enter` do
too while the bar has focus, and `Esc` closes it. **Aa** matches case.

![The find bar over a response body](/screenshots/find.png)

## Keeping a response

`cmd:response.saveBody` saves the body to a file, as it arrived. `cmd:response.copyCurl` copies the request
as a `curl` command. Every response is also kept in the file's [history](/docs/history).
