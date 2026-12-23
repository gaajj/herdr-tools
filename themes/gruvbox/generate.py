#!/usr/bin/env python3
"""Writes the six Gruvbox themes in mods/gruvbox/themes/ from one palette.

    ./generate.py           write the themes
    ./generate.py --check   exit 1 if a theme file is out of date
"""
import json
import sys
from pathlib import Path

OUT = Path(__file__).parent / "mods/gruvbox/themes"

# Gruvbox by Pavel Pertsev, https://github.com/morhetz/gruvbox
DARK = ["#1d2021", "#282828", "#32302f", "#3c3836", "#504945", "#665c54", "#7c6f64"]
LIGHT = ["#f9f5d7", "#fbf1c7", "#f2e5bc", "#ebdbb2", "#d5c4a1", "#bdae93", "#a89984"]
CONTRASTS = ["hard", "medium", "soft"]  # index into the ramps above
GRAY = "#928374"
NEUTRAL = ["#cc241d", "#98971a", "#d79921", "#458588", "#b16286", "#689d6a"]
BRIGHT = ["#fb4934", "#b8bb26", "#fabd2f", "#83a598", "#d3869b", "#8ec07c"]
FADED = ["#9d0006", "#79740e", "#b57614", "#076678", "#8f3f71", "#427b58"]


def theme(ramp, step, *, fg, strong, black, white, vivid, accent, muted, dim, working):
    """step: 0 hard, 1 medium, 2 soft. ramp[3:] is Gruvbox's bg1 to bg4."""
    bg = ramp[step]
    bg1, bg2, bg3, bg4 = ramp[3:]
    red, green = vivid[0], vivid[1]
    return {
        "background": bg,
        "foreground": fg,
        "selection": bg2,
        "cursor": fg,
        "ansi": [black, *NEUTRAL, white, GRAY, *vivid, strong],
        "colors": {
            "foreground": fg,
            "canvas": ramp[max(step - 1, 0)],
            "chrome": bg,
            "surface": ramp[step + 1],
            "popover": bg1,
            "raised": bg2,
            "hover": fg + "14",  # translucent, so it shows on every surface
            "selected": bg2,
            "border": bg3,
            "input": bg4,
            "muted": muted,
            "dim": dim,
            "accent": accent,
            "accent_foreground": ramp[0],
            "solid": accent,
            "solid_foreground": ramp[0],
            "ring": accent,
            "working": working,
            "blocked": red,
            "done": green,
            "idle": muted,
            "unknown": dim,
        },
    }


def themes():
    for step, contrast in enumerate(CONTRASTS):
        yield f"gruvbox-dark-{contrast}", theme(
            DARK, step, fg="#ebdbb2", strong="#ebdbb2", black=DARK[3], white="#a89984",
            vivid=BRIGHT, accent="#fe8019", muted="#a89984", dim=GRAY, working="#d79921")
        # Black and bright white are both ink here, as in Herdr's own light
        # theme: programs print them as text, and cream on cream can't be read.
        yield f"gruvbox-light-{contrast}", theme(
            LIGHT, step, fg="#3c3836", strong="#282828", black="#3c3836", white="#7c6f64",
            vivid=FADED, accent="#af3a03", muted="#665c54", dim="#7c6f64", working="#b57614")


def main():
    check = "--check" in sys.argv[1:]
    stale = []
    OUT.mkdir(parents=True, exist_ok=True)
    for name, data in themes():
        path = OUT / f"{name}.json"
        text = json.dumps(data, indent=2) + "\n"
        if check:
            if not path.exists() or path.read_text() != text:
                stale.append(path.name)
        else:
            path.write_text(text)
    if stale:
        sys.exit("out of date, run generate.py: " + ", ".join(stale))


if __name__ == "__main__":
    main()
