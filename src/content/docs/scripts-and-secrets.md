---
title: Scripts and secrets
description: Checks, captures, JavaScript handlers and secrets from your system, and the trust Arana asks for before it uses them.
category: Requests
order: 30
---

A request can do more than send: check its response, keep a value for the next request, or run JavaScript.
These live in the Scripts tab (`cmd:request.tab.scripts`), as lines of the `.http` file Editora runs the same
way.

## Before the request

Above the request line: directives such as `# @assert status == 200` (a check on the response) and
`# @capture token = $.access_token` (a value for later requests), file variables such as `@local = value`,
and pre-request scripts:

```http
# @assert status == 200
# @capture token = $.access_token
< {% request.variables.set("ts", Date.now().toString()) %}
POST {{base_url}}/login
```

## After the response

After the body: response handlers, JavaScript that can test the response and set variables, and response
files, which save the body:

```http
> {%
  client.test("ok", () => client.assert(response.status === 200));
  client.global.set("id", response.body.id);
%}
>> ./last-response.json
```

The checks' and tests' results are in the response's **Tests** tab.

## Node.js

JavaScript handlers and pre-request scripts run with Node.js. Arana finds `node` on your `PATH`; Settings →
Requests & scripts can point it at another one (Browse, or Detect), and sets how long a script may run before
it is stopped (10 seconds by default). Without Node.js, the rest of the request still works and the response
says the scripts didn't run. `cmd:help.doctor` checks that the Node.js Arana would use runs, and says what to
install when it doesn't.

## Secrets from your system

`{{$env.NAME}}` reads an environment variable of your system, `{{$dotenv.NAME}}` a value from a `.env` file
next to the `.http` file. These can be secrets, so Arana asks before it sends one: the dialog names each
secret it reads and the host it would go to.

## Asking first

Because a `.http` file can come from anywhere (a repository you just cloned, a colleague), Arana asks before
a request uses your secrets or runs scripts on your computer:

- **Allow once** sends this request as it is;
- **Trust folder** sends it, and stops asking for every request in that folder;
- **Don't send** leaves it unsent.

Settings → Trusted folders lists the folders you trust; `Delete` removes one, as does
`cmd:trust.remove`. A trusted folder's requests ask again once it is removed.
