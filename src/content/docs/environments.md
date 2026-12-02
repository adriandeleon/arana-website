---
title: Environments
description: Variables per environment from http-client.env.json, secrets in the private file, and choosing one per file.
category: Requests
order: 20
---

An environment is a set of variables, such as the `base_url` of your development server and that of staging.
Arana reads them from the same files Editora and other `.http` tools read, found the way Editora finds
them, next to your `.http` files:

- `http-client.env.json`, the shared values, which you keep in version control;
- `http-client.private.env.json`, the secrets (tokens, passwords), which you keep out of it.

```json
{
  "$shared": { "api": "{{base_url}}/api/v1" },
  "dev": { "base_url": "http://localhost:8080" },
  "staging": { "base_url": "https://staging.example.com" }
}
```

`$shared` holds values every environment gets, and a value can use other variables.

## Choosing one

`cmd:env.choose` lists the environments; the menu at the top right shows the current one. The choice is kept
per `.http` file, and shared with Editora's history, so both apps send a file's requests to the same place.
With **No environment**, `{{variables}}` the file itself doesn't define are sent as empty text, and the
response's Notes tab says so.

## Editing them

`cmd:env.edit` opens both files in a dialog, one tab each, checked as JSON before they are saved. A file
over 1 MB is left to a text editor.

Variables can also come from the file itself (`@base = https://example.com` above a request), from earlier
responses (`{{create.response.body.$.id}}`, through a request's `# @name`), and from your system: see
[Scripts and secrets](/docs/scripts-and-secrets) for `$env` and `$dotenv`.
