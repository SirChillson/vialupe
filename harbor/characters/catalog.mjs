export const palettes = {
  skin: ["#f2ba86", "#d68a52", "#b66a3e", "#935138", "#653a2a", "#42291f"],
  hair: ["#241d22", "#4c2a20", "#9e4c29", "#da9b40", "#c8b5a4", "#f4e8ca"],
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
    "#f3d7a4",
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
    height: 1.117,
    shoulder: 0.17,
    waist: 0.119,
    depth: 0.115,
    hips: 0.137,
    arm: 0.637,
    leg: 0.716,
    head: 0.627,
    neck: 0.126,
  },
  {
    name: "Classic",
    height: 1,
    shoulder: 0.24,
    waist: 0.159,
    depth: 0.141,
    hips: 0.181,
    arm: 1.02,
    leg: 0.974,
    head: 0.79,
    neck: 0.086,
  },
  {
    name: "Broad",
    height: 0.872,
    shoulder: 0.382,
    waist: 0.243,
    depth: 0.185,
    hips: 0.245,
    arm: 1.53,
    leg: 1.277,
    head: 1.036,
    neck: 0.058,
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
