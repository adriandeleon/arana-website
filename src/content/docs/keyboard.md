---
title: Keyboard and keymaps
description: The command palette, the menus, the CUA and Emacs keymaps, and changing any command's key.
category: Customization
order: 10
---

Everything Arana does is a command, every command is in the palette, and most have a key. The empty response
pane shows the main ones, and `cmd:help.shortcuts` opens Settings → Keyboard, with every one of them.

![The response pane's keyboard reminder](/screenshots/keyboard-first.png)

## The palette

`cmd:palette.show` opens one list of everything: commands, the requests in the folder, and the environments.
Type a few letters of any of them; `Enter` runs the selected row. A command that can't run right now is listed
greyed, and the line under the list says why.

![The palette: the folder's requests, then the commands with their keys](/screenshots/palette.png)

Narrower palettes:

- `cmd:palette.commands`: commands only;
- `cmd:palette.requests`: go to a request;
- `cmd:env.choose`: choose an environment.

## Menus

The menu bar has every command too, each row with its key: File, Edit, Request, Response, Environment, View and
Help. `F10` or `Alt` opens it.

## Keymaps

Arana ships two keymaps:

- **CUA**, the default: `Ctrl+S` saves, `Ctrl+F` finds, `Ctrl+K` opens the palette. On macOS it uses `Cmd`
  where other systems use `Ctrl`.
- **Emacs**: `C-x C-s` saves, `C-s` finds, `M-x` opens the palette. A chord with a space is a sequence: type
  `C-x`, and the status bar shows it while it waits for the next key.

`cmd:settings.keymap` or Settings → Keyboard switches between them. The [keybindings page](/keybindings) lists
every command in both.

## Your own keys

Settings → Keyboard lists every command with its category and key, and the search field at the top narrows it.
**Change…** (or `cmd:keyboard.rebind` from the palette) asks for the new key: press it, and if another command
has it, Arana says which before you take it over. **Reset** (`cmd:keyboard.reset`) gives a command its
keymap's key back. Your keys stay on top of whichever keymap you choose.

![Settings → Keyboard](/screenshots/settings-keyboard.png)
