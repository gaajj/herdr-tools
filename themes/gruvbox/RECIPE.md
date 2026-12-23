# Gruvbox

All six Gruvbox themes for Herdr, dark and light, each in hard, medium and soft contrast. They color the terminals and the whole window, and a small popup lets you pick one.

![Gruvbox](preview.png)

## What you see

- **Six themes:** `gruvbox-dark-hard` (`#1d2021`), `gruvbox-dark-medium` (`#282828`), `gruvbox-dark-soft` (`#32302f`), `gruvbox-light-hard` (`#f9f5d7`), `gruvbox-light-medium` (`#fbf1c7`) and `gruvbox-light-soft` (`#f2e5bc`).
- **The window:** the sidebar and tab bar share the terminal's background, separated by thin borders. Text is cream on dark and brown on light. The accent is Gruvbox orange: `#fe8019` on dark, `#af3a03` on light.
- **The popup:** 520px wide, 60px from the top. A row of three dark tiles above a row of three light ones. Each tile shows the theme's background, a text sample and seven of its colors, with its contrast below. The theme in use says "In use".

## How it behaves

- "Gruvbox: choose a theme" in the command palette opens the popup, as does `herdr-app do mod.open --name gruvbox`.
- Opening it copies any of the six themes missing from the app home's `themes/`. It never replaces a file that is already there.
- A click uses a theme. Arrow keys move the orange outline, Enter uses the outlined theme and Esc closes the popup.
- Herdr keeps one theme for dark mode and one for light mode, and a pick sets the matching one. The popup stays open so both can be chosen. The row for the other mode says "Shows when Herdr is in light mode" (or dark).
- Once copied, the themes are also in Settings › Look and the command palette, and keep working if the mod is removed.
- Agent status, dark then light: working is yellow (`#d79921`, `#b57614`), blocked is red (`#fb4934`, `#9d0006`), done is green (`#b8bb26`, `#79740e`), idle is grey-brown (`#a89984`, `#665c54`).

## Built from

- One mod, `mods/gruvbox/`: `mod.json`, `main.js` and the themes in `themes/*.json`. It has `"place": "none"`, so it adds nothing to the layout. No `keys.json`.
- From `herdr`: `readTextFile` and `writeTextFile` to add the themes, `themes()` and `settings()` to draw the tiles, `run("app.theme", { name })` to use one. It starts no programs and doesn't use the network. It writes only to `themes/` in the app home.
- `generate.py` writes the theme files from one palette. Change colors there, then run it. `generate.py --check` fails if the files are out of date. The mod doesn't need it.
- The palette is [Gruvbox](https://github.com/morhetz/gruvbox) by Pavel Pertsev.

## Watch out

- Panel text and surfaces turn neutral grey unless a theme sets them in `colors`, so each theme sets them all.
- Herdr leaves an invalid theme file out of the list without a message.
- `app.theme` with a light theme changes nothing on screen in dark mode, and the other way round. That is why the popup labels the rows.
- In the light themes, ANSI black and bright white are both dark, as in Herdr's own light theme. Cream text on a cream background can't be read.
- Gruvbox's normal yellow, green and aqua are soft on light backgrounds. Raise `minimum_contrast` in `settings.json` if they are hard to read.
- Because existing files are kept, updating the mod doesn't change themes it added earlier. Delete those from `themes/` and open the popup again.
- `main.js` reads from `mods/gruvbox/`. If you rename the folder, change `FOLDER` in `main.js` and the name in `mod.json`'s `palette` too.

## Done when

1. `herdr-app check mods/gruvbox` passes.
2. Opening the popup puts six `gruvbox-*.json` files in `themes/`, and an edited one keeps its edits.
3. Each tile switches the theme, and "In use" moves to it.
4. Arrows, Enter and Esc work.
5. `herdr-app status` reports no errors from the mod.
