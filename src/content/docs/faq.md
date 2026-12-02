---
title: FAQ
description: Common questions about Arana, Editora, .http files and the keyboard.
category: Help
order: 20
---

### Do I need Editora?

No. Arana runs on its own. It shares Editora's engine and its history files, so the two work well side by
side on the same folder, but neither needs the other.

### Will Arana change my files?

Only the lines you edit in the form. Comments, blank lines, scripts and anything else the form doesn't show
are written back exactly as they were, and a file another program changed is never overwritten without
asking. The Source tab (`cmd:request.tab.source`) shows a request's lines as they are in the file.

### Does it work with the JetBrains HTTP Client's files?

Yes: `.http` and `.rest` files, `http-client.env.json` and `http-client.private.env.json`, `{{variables}}`,
`# @name`, response handlers, `>>` files and `GRAPHQL` requests are the same format (see
[GraphQL](/docs/requests#graphql)). What the engine doesn't run (gRPC, WebSocket and GraphQL subscriptions) is
listed in the sidebar and reported when you send it.

### Why does a request say a variable was sent empty?

The variable isn't defined in the file or the chosen environment. Choose an environment with
`cmd:env.choose`, or define it; the response's Notes tab names the variable.

### Why does Arana ask before sending?

The request uses secrets from your system (`$env`, `$dotenv`) or runs JavaScript on your computer. A `.http`
file can come from anyone, so Arana asks once, or for the whole folder when you trust it: see
[Scripts and secrets](/docs/scripts-and-secrets).

### Can I use Emacs keys, or my own?

Yes: Settings → Keyboard picks the Emacs, IntelliJ, VS Code or Sublime Text keymap and changes any command's key. See
[Keyboard and keymaps](/docs/keyboard).

### Does Arana collect anything?

No. The only request Arana makes of its own is the daily update check to GitHub, which you can turn off. See
[Files and folders](/docs/files-and-folders).

### Can I run my requests in CI?

Yes, with `arana http`, which prints the results, writes a JUnit report and exits non-zero when a test fails.
See [Command line](/docs/command-line).
