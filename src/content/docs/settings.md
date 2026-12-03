---
title: Settings
description: Every setting on its page, finding one by search, the language, and backing your settings up.
category: Customization
order: 20
---

`cmd:settings.open`, or the gear at the top right, opens Settings. A change applies as you make it and is
saved at once: there is no OK button. Every setting is also a command in the palette, such as
`cmd:view.lineNumbers` or `cmd:settings.codeFontSize`.

![Settings → Appearance](/screenshots/settings.png)

| Page | What it sets |
|---|---|
| Appearance | the theme (follow the system, light, dark or high contrast), the language, the zoom, the code font size, line wrap and line numbers in the response, the status bar, and menus in the title bar |
| Requests & scripts | where Node.js is (Browse, or Detect on your `PATH`), how long a script may run, and the Doctor, which checks your setup |
| History | sharing the response history with Editora, where it is kept, and clearing the open file's |
| Trusted folders | the folders whose secrets and scripts are used without asking; `Delete` removes one |
| Keyboard | the keymap (CUA, Emacs, IntelliJ, VS Code or Sublime Text) and every command's key: see [Keyboard and keymaps](/docs/keyboard) |
| Updates | the once-a-day check for a new version (on by default), and Check now |
| Backup | export your settings to a `.zip`, or import them from one |

## Finding a setting

The field at the top finds a setting by its name, its description or a related word: it shows the page that
has it and hides the rest. `Esc` empties it.

![Searching Settings for "time"](/screenshots/settings-search.png)

## Language

Arana speaks English, Spanish, Portuguese, French, Italian and German. It starts in your system's language
when it has it, and in English otherwise. Appearance → Language (or `cmd:settings.language`) picks another;
it takes effect the next time Arana starts. Dates and numbers keep your system's way of writing them.

## Zoom and theme

`cmd:view.textZoomIn`, `cmd:view.textZoomOut` and `cmd:view.textZoomReset` zoom the text of the request, the
scripts and the response: the code font size, from 9 to 24 pixels.
`cmd:view.uiZoomIn`, `cmd:view.uiZoomOut` and `cmd:view.uiZoomReset` zoom the whole window, menus included,
from 80% to 200%. `cmd:view.theme` switches between light and dark.

The light and dark themes are Caret & Ink, the ones Editora wears, with a teal accent. Green, amber and red
mean only success, warning and failure; method badges are in the accent (GET) or violet (the methods that
change data).

High contrast is white text on black, every color at 7:1 or more. Choose it in Appearance → Theme; while
Windows' own high-contrast mode is on, Arana uses it whatever you chose, and goes back when the mode ends.

Every on/off setting is a switch the keyboard works: `Tab` reaches it and `Space` or `Enter` flips it.

## Backup

**Export settings…** (`cmd:config.export`) writes `arana-config-<date>-<time>.zip` with your settings, not the
logs or the response history. **Import settings…** (`cmd:config.import`) reads one back and asks which parts to
take: preferences, recent folders and environment choices, and trusted folders, which stay unticked unless you
tick them. The window's size and the request you had open stay as they are on this computer.
