---
title: Requests and the form
description: How Arana's form maps to the .http file, and how to add, rename, move, delete and import requests.
category: Requests
order: 10
---

Every request in a `.http` file opens as a form. The form is another view of the same text: change a field,
and Arana rewrites just the lines that field covers. Comments, scripts, blank lines and anything else the
form doesn't show stay exactly as they were.

![The Headers tab, with a header switched off](/screenshots/headers.png)

## The tabs

| Tab | Key | What it edits |
|---|---|---|
| Params | `cmd:request.tab.params` | the query string of the request line, one row per parameter |
| Headers | `cmd:request.tab.headers` | the header lines, one row per header |
| Body | `cmd:request.tab.body` | the body, as written; `cmd:request.formatJson` formats JSON. For a GraphQL request it is called Query: see [GraphQL](#graphql) |
| Auth | `cmd:request.tab.auth` | the `Authorization` header: a bearer token, Basic or Digest, or a value of your own |
| Options | `cmd:request.tab.options` | the `# @` lines above the request: redirects, the cookie jar, history, encoding, timeouts and the request's name |
| Scripts | `cmd:request.tab.scripts` | what runs before the request (checks, captures, variables, pre-request scripts) and after the response (handlers and response files) |
| Source | `cmd:request.tab.source` | the request's lines, verbatim |

The method is a list (`cmd:request.cycleMethod` steps through it) and `cmd:request.focusUrl` puts the cursor
in the URL. In the header and param rows, `Enter` moves to the next field; `cmd:request.toggleRow` switches
a row off without deleting it, and `cmd:request.removeRow` removes it (`cmd:edit.undo` brings it back).

## How the form maps to the file

| In the form | In the `.http` file |
|---|---|
| The title | `### Title` above the request, or `# @name x` when it has one |
| Method, URL and params | the request line; params are its query string |
| A header switched off | `# Name: value`, a comment, which Editora skips too |
| Auth | the `Authorization` header (`Bearer …`, `Basic user pass`, `Digest user pass`) |
| Options | `# @no-redirect`, `# @no-cookie-jar`, `# @no-log`, `# @no-auto-encoding`, `# @timeout`, `# @connection-timeout`, `# @name` |
| Scripts | the lines above the request line, and the handlers and `>>` lines after the body |

The body can also be a file: `< ./payload.json` sends it as it is, `<@ ./template.json` with its
`{{variables}}` filled in. `cmd:request.bodyFromFile` picks one, and the Content-Type list sets the header.

## GraphQL

GRAPHQL is in the method list, after the HTTP methods, and is a command too (`cmd:method.GRAPHQL`). A
GraphQL request has a purple **GQL** badge in the sidebar, the palette and the method list, and its Body tab
is called **Query**: the query on top, a **Variables (JSON)** editor below it, and a divider between them
that you can drag. `cmd:request.formatJson` lays out the variables, and `cmd:find.show` searches whichever
of the two you are in. A query is written in the request, so `cmd:request.bodyFromFile` is not available
for one.

In the file, a GraphQL request keeps the JetBrains form that Editora reads: `GRAPHQL` and the URL, the
headers, a blank line, the query, then, if there are any, a blank line and the variables as a JSON object.

```http
### Find a user
GRAPHQL https://api.example.com/graphql
Authorization: Bearer {{token}}

query User($id: ID!) {
  user(id: $id) { name email }
}

{
  "id": "{{userId}}"
}
```

Arana sends it as a `POST` to the URL with a JSON body, `{"query": …, "variables": …}`, and
`Content-Type: application/json` unless the request sets a `Content-Type` of its own. `{{variables}}` work in
both the query and the variables.

Queries and mutations are sent. A `subscription` needs a WebSocket, so Arana doesn't send it, and it doesn't
send a request whose query is empty either.

## Adding and arranging requests

| Command | |
|---|---|
| `cmd:request.new` | a new request at the end of the file |
| `cmd:request.duplicate` | a copy of this one, below it |
| `cmd:request.rename` | rename it (double-clicking the title does too) |
| `cmd:request.moveUp`, `cmd:request.moveDown` | move it in the file |
| `cmd:request.delete` | delete it, after asking; its lines are removed from the file |
| `cmd:request.prev`, `cmd:request.next` | open the previous or next request |
| `cmd:palette.requests` | find any request in the folder by typing part of its name or URL |

In the sidebar, `Enter` opens a request, `Space` sends it, `F2` renames it and `Delete` deletes it.

## cURL

`cmd:request.importCurl` turns a `curl` command on the clipboard into a new request: method, URL, headers
and body. `cmd:response.copyCurl` copies the open request as a `curl` command, with its variables filled in.

## Saving, and files changed elsewhere

Edits are written into the file when you pause typing, and saved in the background; `cmd:file.save` saves
everything now. When another program changes a file (Editora, git), Arana reads it again, unless you have
unsaved edits to it: then it asks which version to keep, and never overwrites the other program's change
silently. `cmd:file.reload` reads every file again, and asks first if that would throw away edits.
