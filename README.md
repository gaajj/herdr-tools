# herdr-tools

Mods for the [Herdr](https://herdr.dev) desktop app.

| Mod | What it does |
|---|---|
| [Gruvbox](themes/gruvbox) | All six Gruvbox themes: dark and light, each in hard, medium and soft contrast |

## Install

Ask an agent running in Herdr, for example:

```text
Read ~/.config/herdr-app/AGENTS.md, then add this mod: github.com/gaajj/herdr-tools/tree/main/themes/gruvbox
```

Or copy it yourself:

```sh
git clone https://github.com/gaajj/herdr-tools.git
cp -rn herdr-tools/themes/gruvbox/mods/gruvbox ~/.config/herdr-app/mods/
```

Then open the command palette and run **Gruvbox: choose a theme**.

## Contribution

Each mod has its own folder, laid out the way the
[gallery](https://herdr.dev/gallery/?type=mods) expects:

```text
<group>/<name>/
  mods/<name>/   the mod: main.js, mod.json and its files
  RECIPE.md      what it is and how to rebuild it
  preview.png    a screenshot from `herdr-app shot`
```

Run `herdr-app check <group>/<name>/mods/<name>` before committing.

## License

[MIT](LICENSE). The Gruvbox palette is by [Pavel Pertsev](https://github.com/morhetz/gruvbox).
