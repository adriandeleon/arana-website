---
title: Arana documentation
description: What Arana is, how it relates to Editora, and where to start.
category: Getting started
order: 1
---

Arana is a desktop HTTP client for `.http` files. You open a folder, every request in its `.http` files
shows up in the sidebar, and each one opens as a form: method, URL, params, headers, body, auth, options and
scripts. When you change something in the form, Arana rewrites only the lines that changed, so the file
stays the plain text you would write by hand, and it keeps working in [Editora](https://editora-project.dev)
and the other editors that read `.http` files.

![Arana's window: the sidebar of requests, the request form and a JSON response](/screenshots/window.png)

Arana is built for the keyboard. Everything it does is a command in the palette (`cmd:palette.show`), and
most commands have a key of their own. A mouse works everywhere too.

## Where to start

- **[Getting started](/docs/getting-started)**: install Arana, open a folder and send your first request.
- **[Requests and the form](/docs/requests)**: how the form maps to the `.http` file, and how to add,
  rename, move and delete requests.
- **[Environments](/docs/environments)** and **[Scripts and secrets](/docs/scripts-and-secrets)**:
  variables per environment, and the JavaScript handlers and secrets Arana asks about before it uses them.
- **[Sending and responses](/docs/sending)**, **[Run All](/docs/run-all)** and **[History](/docs/history)**:
  what happens when you send.
- **[Keyboard and keymaps](/docs/keyboard)**, and the full list of **[keybindings](/keybindings)**.

## Arana and Editora

Arana and Editora share one engine, `editora-http`: the same parser, variables, environments, `@assert`
checks, captures, JavaScript handlers and command-line runner. Editora is a text editor that runs `.http`
files; Arana is a form over the same files. They also share the response history, so a request you send in
one shows up in the other's history.
