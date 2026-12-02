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
Type a few letters of any of them; `Enter` runs the selected row. A command is found by the words of its name
and of its id, and one whose name holds what you typed comes first. A command that can't run right now is
listed greyed, and the line under the list says why.

![The palette: the folder's requests, then the commands with their keys](/screenshots/palette.png)

Narrower palettes:

- `cmd:palette.commands`: commands only;
- `cmd:palette.requests`: go to a request;
- `cmd:env.choose`: choose an environment.

These pickers, and every "Which …?" choice, name what they choose above the field and open on the value in
force.

### Moving in the list

The arrows and `Page Up`/`Page Down` always move; `Ctrl+Home` and `Ctrl+End` go to the first and last row. The
keymap's own keys move too: in Emacs, `cmd:nav.lineDown`, `cmd:nav.lineUp`, `cmd:nav.pageDown` and
`cmd:nav.pageUp` (`C-n`, `C-p`, `C-v`, `M-v`), which Settings → Keyboard can change like any other.

The **help key** opens the selected command's row on the [keybindings page](/keybindings): the first of
`Ctrl+H`, `F1` and `Shift+F1` that your keymap leaves free. That is `Shift+F1` in CUA, `Ctrl+H` (Control) in its
macOS variant, and `F1` in Emacs, which keeps `C-h` for its own keys.

## Menus

The menu bar has every command too, each row with its key: File, Edit, Request, Response, Environment, View and
Help. `F10` or `Alt` opens it.

## Keymaps

Arana ships five keymaps, each with its macOS variant:

- **CUA**, the default: `Ctrl+S` saves, `Ctrl+F` finds, `Ctrl+K` opens the palette. On macOS it uses `Cmd`
  where other systems use `Ctrl`.
- **Emacs**: `C-x C-s` saves, `C-s` finds, `M-x` opens the palette. A chord with a space is a sequence: type
  `C-x`, and the status bar lists the keys that can follow it, with what each one runs.
- **IntelliJ**: CUA with IntelliJ's keys where Arana has the same action: `Ctrl+Shift+A` lists the commands,
  `Ctrl+Shift+N` goes to a request, `Shift+F6` renames, `Ctrl+Alt+S` opens Settings, `Alt+1` focuses the sidebar
  (the response's tabs move to `Ctrl+Alt+1` … `Ctrl+Alt+5`).
- **VS Code**: `F1` opens the palette, `Ctrl+Shift+E` focuses the sidebar, `Alt+Up` and `Alt+Down` move a
  request, `Ctrl+K Ctrl+S` shows the keys; `Ctrl+=` zooms the window, and `Ctrl+Alt+=` the text.
- **Sublime Text**: `Ctrl+Shift+P` lists the commands, `Ctrl+P` goes to a request, `Ctrl+K Ctrl+B` hides the
  sidebar and `Ctrl+0` focuses it, `Ctrl+Shift+D` duplicates a request.

`cmd:settings.keymap` or Settings → Keyboard switches between them. The [keybindings page](/keybindings) lists
every command in CUA and in Emacs.

## Moving between areas

`cmd:view.nextArea` and `cmd:view.previousArea` move the keys from the sidebar to the request, to the response
and round.

## Your own keys

Settings → Keyboard lists every command with its category and key, and the search field at the top narrows it.
**Change…** (or `cmd:keyboard.rebind` from the palette) asks for the new key: press it, and if another command
has it, Arana says which before you take it over. **Reset** (`cmd:keyboard.reset`) gives a command its
keymap's key back. Your keys stay on top of whichever keymap you choose.

![Settings → Keyboard](/screenshots/settings-keyboard.png)
