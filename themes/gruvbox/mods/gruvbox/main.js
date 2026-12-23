// Gruvbox for Herdr: adds the themes in ./themes to the app's own themes/
// folder, then lets you pick one. Once added, they are ordinary themes:
// Settings and the command palette list them without this mod.

import { View, div } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import {
  appHome, checking, closeOverlay, props, readTextFile, run, settings, theme, themes, writeTextFile,
} from "herdr";

const FOLDER = "mods/gruvbox/themes";
const CONTRASTS = ["hard", "medium", "soft"];
const MODES = ["dark", "light"];
const nameOf = (mode, contrast) => `gruvbox-${mode}-${contrast}`;
const NAMES = MODES.flatMap((mode) => CONTRASTS.map((contrast) => nameOf(mode, contrast)));
const title = (word) => word[0].toUpperCase() + word.slice(1);

// Never replaces a file: a theme you edited stays yours.
async function addMissingThemes() {
  for (const name of NAMES) {
    const target = `${appHome()}/themes/${name}.json`;
    if ((await readTextFile(target)) !== null) continue;
    const text = await readTextFile(`${appHome()}/${FOLDER}/${name}.json`);
    if (text === null) throw new Error(`${FOLDER}/${name}.json is missing`);
    await writeTextFile(target, text, null);
  }
}

export default class Gruvbox extends View {
  init(_props, cx) {
    const { dark, theme_dark, theme_light } = settings();
    this.selected = Math.max(NAMES.indexOf(dark ? theme_dark : theme_light), dark ? 0 : CONTRASTS.length);
    this.ready = false;
    this.error = null;
    this.handle = cx.focus_handle();
    this.handle.focus();
    if (checking()) return;
    cx.spawn(async (cx) => {
      try {
        await addMissingThemes();
        this.ready = true;
      } catch (error) {
        this.error = String(error?.message ?? error);
      }
      cx.notify();
    });
  }

  // Herdr keeps one theme for light mode and one for dark mode; app.theme sets
  // the one that matches, so the popup stays open to pick both.
  pick(index, cx) {
    this.selected = index;
    if (this.ready) run("app.theme", { name: NAMES[index] });
    cx.notify();
  }

  key(event, cx) {
    const columns = CONTRASTS.length;
    const step = { left: -1, right: 1, up: -columns, down: columns }[event.key];
    if (event.key === "escape") closeOverlay(props().overlay);
    else if (event.key === "enter") this.pick(this.selected, cx);
    else if (step === undefined) return;
    else {
      const next = this.selected + step;
      if (next >= 0 && next < NAMES.length) this.selected = next;
      cx.notify();
    }
    cx.stop_propagation();
  }

  tile(t, name, contrast, index, current) {
    const colors = themes().find((entry) => entry.name === name)?.colors;
    const focused = index === this.selected;
    return v_flex()
      .id(name)
      .flex_1()
      .gap(6)
      .p(6)
      .rounded(8)
      .border_1()
      .border_color(focused ? t.accent : t.border)
      .cursor_pointer()
      .hover((s) => s.bg(t.hover))
      .on_click((_event, cx) => this.pick(index, cx))
      .child(
        v_flex()
          .h(56)
          .p(8)
          .justify_between()
          .rounded(5)
          .bg(colors?.background ?? t.background)
          .when(Boolean(colors), (el) => el
            .child(div().text_size(12).text_color(colors.terminal_foreground).child("Aa"))
            .child(h_flex().gap(5).children(
              ["accent", "ansi9", "ansi10", "ansi11", "ansi12", "ansi13", "ansi14"].map((color) =>
                div().w(8).h(8).rounded(4).bg(colors[color])),
            ))),
      )
      .child(
        h_flex()
          .justify_between()
          .text_size(12)
          .child(div().text_color(t.foreground).child(title(contrast)))
          .when(name === current, (el) => el.child(div().text_color(t.accent).child("In use"))),
      );
  }

  render() {
    const t = theme();
    const look = settings();
    return v_flex()
      .id("gruvbox")
      .track_focus(this.handle)
      .on_key_down((event, cx) => this.key(event, cx))
      .p(16)
      .gap(14)
      .bg(t.popover)
      .text_color(t.foreground)
      .child(div().text_size(15).font_semibold().child("Gruvbox"))
      .children(MODES.map((mode, row) => {
        const active = (mode === "dark") === Boolean(look.dark);
        return v_flex()
          .gap(6)
          .child(
            h_flex()
              .justify_between()
              .text_size(12)
              .text_color(t.muted)
              .child(title(mode))
              .when(!active, (el) => el.child(`Shows when Herdr is in ${mode} mode`)),
          )
          .child(h_flex().gap(8).children(CONTRASTS.map((contrast, column) =>
            this.tile(t, nameOf(mode, contrast), contrast, row * CONTRASTS.length + column, look[`theme_${mode}`]))));
      }))
      .when(this.error !== null, (el) =>
        el.child(div().text_size(12).text_color(t.blocked).child(`Couldn't add the themes: ${this.error}`)))
      .child(div().text_size(11).text_color(t.muted).child("Arrows to move, Enter to use, Esc to close"));
  }
}
