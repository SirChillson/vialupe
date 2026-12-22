import {
  group,
  box,
  rod,
  line,
  egg,
  batch,
  shadow,
  pi,
  cos,
  sin,
} from "./shapes.mjs";

// The quay cashier's bronze-bound strongbox. The mint mark repeats on the map.
export function coffer(scene, register, blocks) {
  const x = -4.675,
    z = -5.34;
  const g = group(scene, x, 0, z);
  const gold = "#efae4a",
    shade = "#85441f",
    blue = "#195957",
    edge = "#ffc96a";
  box(g, "#87604a", 0, 0.068, 0, 1.13, 0.136, 0.89);
  box(g, "#e0b880", 0, 0.15, 0, 1.16, 0.067, 0.93);
  box(g, "#122e2f", 0, 0.48, 0, 1, 0.56, 0.71);
  for (let i = 0; i < 4; i++)
    box(g, i % 2 ? blue : "#286962", 0, 0.31 + i * 0.116, 0, 1.01, 0.107, 0.72);
  for (const h of [0.237, 0.696, 0.769]) {
    box(g, shade, 0, h, 0, 1.06, 0.071, 0.758);
    box(g, gold, 0, h + 0.02, 0, 1.078, 0.039, 0.767);
  }
  for (let i = 0; i < 11; i++) {
    const a = ((i + 0.5) * pi) / 11;
    box(
      g,
      i % 2 ? blue : "#32746e",
      0,
      0.76 + 0.277 * sin(a),
      0.33 * cos(a),
      1,
      0.105,
      0.094,
    ).rotation.x = -a;
  }
  for (const k of [-1, 1]) {
    const a = k * 0.51;
    const end = group(g, a, 0.76, 0, (k * pi) / 2);
    egg(end, blue, 0, 0, 0, 0.37, 0.294, 0.027, true);
    line(
      g,
      shade,
      [
        [a, 0.56, -0.163],
        [a * 1.14, 0.46, -0.15],
        [a * 1.14, 0.46, 0.15],
        [a, 0.56, 0.163],
      ],
      0.026,
    );
  }
  for (const u of [-0.446, -0.32, 0, 0.32, 0.446]) {
    const r = u === 0 ? 0.044 : 0.029;
    const arch = Array.from({ length: 13 }, (_, i) => [
      u,
      0.76 + 0.324 * sin((i * pi) / 12),
      0.38 * cos((i * pi) / 12),
    ]);
    line(g, gold, [[u, 0.22, 0.38], ...arch, [u, 0.22, -0.38]], r);
    for (const j of [-1, 1])
      for (const y of [0.32, 0.62, 0.78]) egg(g, edge, u, y, j * 0.408, 0.025);
  }
  for (const j of [-1, 1]) {
    const seal = group(g, 0, 0.65, j * 0.42, j > 0 ? 0 : pi);
    for (const [r, d, c] of [
      [0.208, 0, shade],
      [0.191, 0.03, edge],
      [0.164, 0.043, gold],
    ]) {
      rod(seal, c, [0, 0, d], [0, 0, d + 0.027], r, r, 16);
    }
    line(
      seal,
      "#743520",
      [
        [-0.095, -0.084, 0.076],
        [0, 0.108, 0.076],
        [0.095, -0.084, 0.076],
      ],
      0.027,
    );
    egg(seal, edge, 0, -0.07, 0.077, 0.031);
  }
  batch(g);
  shadow(scene, x, 0.014, z, 1.7, 1.7);
  blocks.push([x, z, 0.714, 0.714]);
  register(
    "bank",
    g,
    {
      name: "Harbor bank",
      verb: "Open",
      kind: "bank",
      solid: true,
      reach: 1.13,
      examine:
        "The inscription promises a guard on duty at all hours. His sandals are here.",
    },
    ["bank"],
  );
}
