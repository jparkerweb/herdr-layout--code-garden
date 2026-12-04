// Every Code Garden plant in every mood, for tuning the art. Open: herdr-app do mod.open --name garden-gallery
import { View, div } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { theme } from "herdr";
import { plantMood, plantWidth, MOODS, ALL_SPECIES, GROWTH_NAMES } from "./plant.js";

const SPECIES = ALL_SPECIES.map((s) => s.id);
const H = 34;

// One plant at a time: its ten states are 800 or so rectangles, and all 16 plants in one
// render run past Herdr's time limit ("interrupted"), sooner on a busy machine.

export default class Gallery extends View {
  init() { this.species = SPECIES[0]; }

  // Every plant by name, eight a row: click one to see it.
  picker(t) {
    const chip = (s) => div().id(`show-${s}`).w(72).h(20).flex().items_center().justify_center().rounded(3).cursor_pointer()
      .text_color(s === this.species ? t.foreground : t.dim).when(s === this.species, (el) => el.bg(t.selected)).hover((el) => el.bg(t.hover))
      .on_click((_e, cx) => { this.species = s; cx.notify(); }).child(s);
    return v_flex().gap(2).pb(8).children([0, 8].map((i) => h_flex().gap(4).children(SPECIES.slice(i, i + 8).map(chip))));
  }

  render() {
    const t = theme();
    const cols = [...MOODS.map((m) => ({ label: m.label, m: m.id, g: 3 })), ...[0, 1, 2].map((g) => ({ label: GROWTH_NAMES[g], m: "content", g }))];
    return v_flex().size_full().p(12).gap(2).bg(t.popover).text_size(10).text_color(t.dim).overflow_y_scrollbar()
      .child(this.picker(t))
      .child(h_flex().gap(8).child(div().w(70)).children(cols.map((c) => div().w(plantWidth(H)).truncate().child(c.label))))
      .children([this.species].map((s) => h_flex().gap(8).items_center()
        .child(div().w(70).text_color(t.muted).child(s))
        .children(cols.map((c) => div().w(plantWidth(H)).h(H).child(plantMood(c.m, H, { species: s, growth: c.g }))))));
  }
}
