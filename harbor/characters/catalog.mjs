import { expressions } from "./expression.mjs";
export const palettes = {
  skin: ["#f2ba86", "#cf8350", "#b66a3e", "#935138", "#653a2a", "#42291f"],
  hair: ["#291f20", "#4c2a20", "#9e4c29", "#da9b40", "#c8b5a4", "#f4e8ca"],
  scarf: [
    "#ac2f20",
    "#cf8020",
    "#196d70",
    "#304a83",
    "#73335c",
    "#282732",
    "#698040",
    "#f4e3ba",
  ],
  cloth: [
    "#e9c997",
    "#d49956",
    "#538493",
    "#494767",
    "#914636",
    "#4e6047",
    "#a97789",
    "#403438",
  ],
};
// Indices are persisted. Append new entries instead of changing their order.
export const bodies = [
  {
    name: "Lean",
    height: 1.091,
    torso: 0.843,
    cranium: 1.144,
    shoulder: 0.15,
    waist: 0.113,
    depth: 0.109,
    hips: 0.124,
    arm: 0.565,
    leg: 0.644,
    head: 0.534,
    neck: 0.077,
  },
  {
    name: "Classic",
    height: 1,
    torso: 0.855,
    cranium: 1.108,
    shoulder: 0.202,
    waist: 0.149,
    depth: 0.134,
    hips: 0.168,
    arm: 0.901,
    leg: 0.881,
    head: 0.686,
    neck: 0.084,
  },
  {
    name: "Broad",
    height: 0.858,
    torso: 0.899,
    cranium: 1.063,
    shoulder: 0.355,
    waist: 0.239,
    depth: 0.181,
    hips: 0.244,
    arm: 1.516,
    leg: 1.225,
    head: 0.986,
    neck: 0.068,
  },
];
export const heads = [
  { name: "Attic", jaw: 1, nose: 1, brow: 1, smile: 1 },
  { name: "Island", jaw: 0.83, nose: 0.71, brow: 0.67, smile: 0.56 },
  { name: "Highland", jaw: 1.13, nose: 0.9, brow: 1.2, smile: -0.22 },
  { name: "Coastal", jaw: 0.91, nose: 1.18, brow: 0.86, smile: 0.1 },
];
export const outfits = [
  { name: "Courier", top: "linen", neck: "shawl", bag: true },
  { name: "Local", top: "linen" },
  { name: "Traveler", top: "linen", neck: "mantle" },
  { name: "Artisan", top: "apron" },
  { name: "Steward", top: "bordered", neck: "sash" },
];
export const shoes = [
  { name: "Sandals", part: "straps" },
  { name: "Buskins", part: "boots" },
  { name: "Low sandals", part: "low" },
];
export const options = {
  form: ["Masculine", "Feminine"],
  build: bodies.map((b) => b.name),
  face: heads.map((h) => h.name),
  expression: expressions,
  style: ["Curls", "Crop", "Knot", "Waves", "Shaved", "Twists"],
  beard: ["None", "Goatee", "Full", "Stubble"],
  outfit: outfits.map((o) => o.name),
  shoes: shoes.map((s) => s.name),
};
export const initial = {
  ...Object.fromEntries(
    Object.keys({ ...options, ...palettes }).map((k) => [k, 0]),
  ),
  build: 1,
  skin: 1,
};
export function describe(input = {}) {
  const look = { ...initial };
  for (const [k, list] of Object.entries({ ...options, ...palettes })) {
    if (Number.isInteger(input[k]) && list[input[k]]) look[k] = input[k];
  }
  const colors = Object.fromEntries(
    Object.entries(palettes).map(([k, values]) => [k, values[look[k]]]),
  );
  const fit = { ...bodies[look.build] };
  if (look.form) {
    fit.height *= 0.963;
    fit.shoulder *= 0.855;
    fit.waist *= 0.905;
    fit.arm *= 0.872;
    fit.hips *= 1.072;
  }
  return {
    look,
    colors,
    fit,
    features: heads[look.face],
    clothing: outfits[look.outfit],
    footwear: shoes[look.shoes].part,
  };
}
