import {
  group,
  box,
  egg,
  profile,
  cylinder,
  faces,
  rod,
  line,
  batch,
  pi,
  tau,
  sin,
  cos,
  clamp,
  dice,
  shadow,
} from "./shapes.mjs";
import { Color } from "three";

export const palettes = {
  skin: ["#f2ba86", "#d88c55", "#b66a3e", "#935138", "#653a2a", "#42291f"],
  hair: ["#241d22", "#4c2a20", "#9e4c29", "#da9b40", "#c8b5a4", "#f4e8ca"],
  scarf: [
    "#b33121",
    "#cf8020",
    "#196d70",
    "#304a83",
    "#73335c",
    "#282732",
    "#698040",
    "#f4e3ba",
  ],
  cloth: [
    "#f3dfae",
    "#d49956",
    "#538493",
    "#494767",
    "#914636",
    "#4e6047",
    "#a97789",
    "#403438",
  ],
};
export const options = {
  build: ["Lean", "Classic", "Broad"],
  form: ["Masculine", "Feminine"],
  style: ["Curls", "Crop", "Knot", "Waves", "Shaved"],
  beard: ["None", "Goatee", "Full"],
  outfit: ["Courier", "Local", "Traveler"],
};
export const initial = {
  build: 1,
  form: 0,
  style: 0,
  beard: 0,
  outfit: 0,
  skin: 1,
  hair: 0,
  scarf: 0,
  cloth: 0,
};
const belt = "#603521",
  leather = "#884927",
  gold = "#efae43",
  sole = "#382124";
const tone = (c, f) => new Color(c).multiplyScalar(f);

function head(g, { skin: s, hair: h, style, beard, form }) {
  const shadow = tone(s, 0.72),
    lip = form ? "#983d34" : tone(s, 0.44),
    brow = tone(h, 0.72);
  // A tapered jaw with a flatter plane for the eyes and the bridge of the nose.
  profile(
    g,
    s,
    [
      [form ? -0.154 : -0.168, form ? 0.049 : 0.067, 0.076, 0, 0.051],
      [-0.137, form ? 0.081 : 0.119, 0.101, 0, 0.04],
      [-0.065, form ? 0.119 : 0.135, 0.127, 0, 0.014],
      [0.002, 0.148, 0.14],
      [0.079, 0.148, 0.149, 0, -0.01],
      [0.15, 0.105, 0.11, 0, -0.014],
      [0.174, 0.062, 0.075],
    ],
    12,
  );
  for (const a of [-1, 1]) {
    const eye = group(g, a * 0.064, -0.006, 0.13, a * 0.32);
    egg(eye, "#ffead4", 0, 0, 0, 0.035, form ? 0.017 : 0.014, 0.009, true);
    egg(eye, "#271913", -a * 0.004, 0, 0.007, 0.013, 0.015, 0.005, true);
    egg(eye, "#fff1dd", -0.007, 0.005, 0.012, 0.003);
    rod(
      eye,
      "#402421",
      [-0.034 * a, 0.007, 0.003],
      [0.033 * a, 0.011, 0.001],
      0.004,
      0.005,
    );
    line(
      eye,
      brow,
      [
        [-0.041 * a, 0.025, 0.006],
        [0.013 * a, 0.041, 0.007],
        [0.043 * a, 0.032, -0.003],
      ],
      form ? 0.009 : 0.014,
      0.005,
    );
    egg(g, s, a * 0.146, -0.024, -0.002, 0.032, 0.047, 0.027, true);
    egg(g, shadow, a * 0.155, -0.021, 0.016, 0.014, 0.026, 0.009);
    if (form) egg(g, gold, a * 0.151, -0.064, 0.006, 0.012, 0.018, 0.011);
  }
  const L = [-0.024, -0.063, 0.139],
    R = [0.024, -0.063, 0.139],
    T = [0, 0.027, 0.136],
    F = [0, -0.055, form ? 0.182 : 0.202],
    D = [0, -0.071, 0.15];
  faces(g, s, [L, F, T, T, F, R, L, D, F, F, D, R]);
  line(
    g,
    lip,
    [
      [-0.038, -0.096, 0.138],
      [0.007, -0.101, 0.142],
      [0.044, -0.086, 0.136],
    ],
    form ? 0.007 : 0.0045,
    0.003,
  );
  if (beard) {
    profile(
      g,
      h,
      [
        [-0.216, 0.052, 0.058, 0, 0.078],
        [-0.153, 0.106, 0.092, 0, 0.059],
        [-0.119, 0.112, 0.085, 0, 0.053],
      ],
      9,
    ).scale.x = beard === 1 ? 0.48 : 1.1;
    for (const a of [-1, 1]) {
      rod(
        g,
        h,
        [0.002 * a, -0.078, 0.149],
        [a * 0.064, -0.097, 0.134],
        0.012,
        0.019,
      );
      if (beard === 2)
        line(
          g,
          h,
          [
            [a * 0.131, -0.016, 0.044],
            [a * 0.111, -0.118, 0.08],
            [a * 0.06, -0.159, 0.103],
          ],
          0.021,
          0.054,
        );
    }
  }
  if (!form && beard === 0) {
    const freckles = dice(75);
    for (let j = 0; j < 48; j++) {
      const x = freckles() * 0.169 - 0.084,
        y = -0.118 - freckles() * 0.028;
      egg(
        g,
        tone(s, 0.65),
        x,
        y,
        0.138 - 0.51 * x * x - 0.43 * Math.max(0, Math.abs(x) - 0.046),
        0.00165,
      );
    }
  }
  if (style === 4) return;
  const rnd = dice(24);
  egg(g, h, 0, 0.103, -0.023, 0.166, 0.121, 0.17, true);
  egg(g, h, 0, 0.015, -0.068, 0.153, 0.141, 0.114, true);
  for (let i = 0; i < 15; i++) {
    const a = (tau * i) / 15,
      k = cos(a),
      r = (0.052 + rnd() * 0.025) * (style === 1 ? 0.63 : 1);
    egg(
      g,
      tone(h, 0.8 + rnd() * 0.45),
      0.137 * sin(a),
      0.058 + k * 0.063 + rnd() * 0.025,
      0.143 * k - 0.019,
      r,
      r * (style === 3 ? 1.42 : 1),
      r,
    ).rotation.z = rnd() * 3;
    if (k < 0.25 && style === 3)
      egg(
        g,
        h,
        0.124 * sin(a),
        -0.073,
        0.122 * k - 0.04,
        0.07,
        0.166,
        0.087,
        true,
      );
  }
  if (style === 3) {
    for (const a of [-1, 1])
      line(
        g,
        h,
        [
          [a * 0.105, 0.128, 0.08],
          [a * 0.131, 0.018, 0.081],
          [a * 0.113, -0.092, 0.067],
          [a * 0.146, -0.138, 0.062],
        ],
        0.036,
        0.009,
      );
  }
  if (style === 0) {
    for (let i = 0; i < 8; i++)
      egg(
        g,
        tone(h, 1 + rnd() * 0.36),
        sin(i * 2.4) * 0.09,
        0.183 + rnd() * 0.035,
        cos(i * 2.4) * 0.099,
        0.077,
        0.065,
        0.072,
      ).rotation.x = i;
    line(
      g,
      h,
      [
        [-0.045, 0.163, 0.147],
        [-0.107, 0.11, 0.164],
        [-0.087, 0.067, 0.166],
        [-0.11, 0.049, 0.146],
      ],
      0.033,
      0.008,
    );
  }
  if (style === 2) {
    egg(g, h, 0, 0.195, -0.136, 0.115, 0.107, 0.113, true);
    cylinder(g, gold, 0, 0.142, -0.103, 0.101, 0.02);
  }
}
function limb(parent, a, s, cloth, width) {
  const joint = group(parent, a * width, 0.531, 0);
  const arm = group(joint);
  profile(
    arm,
    s,
    [
      [-0.364, 0.052, 0.06, 0, 0.005],
      [-0.312, 0.063, 0.069],
      [-0.2, 0.076, 0.08, 0, 0.016],
      [-0.092, 0.08, 0.087],
      [0.021, 0.076, 0.072],
    ],
    9,
  );
  profile(
    arm,
    cloth,
    [
      [-0.145, 0.109, 0.113],
      [-0.13, 0.105, 0.113, 0, 0.003],
      [-0.038, 0.112, 0.125],
      [0.044, 0.09, 0.1, -a * 0.028],
      [0.065, 0.058, 0.063, -a * 0.049],
    ],
    9,
  );
  profile(
    arm,
    tone(cloth, 0.78),
    [
      [-0.15, 0.11, 0.115],
      [-0.132, 0.111, 0.115],
    ],
    9,
  );
  batch(arm);
  const fore = group(joint, 0, -0.328, 0),
    lower = group(fore);
  profile(
    lower,
    s,
    [
      [-0.314, 0.04, 0.044],
      [-0.242, 0.05, 0.053],
      [-0.119, 0.07, 0.075, 0, 0.004],
      [-0.066, 0.069, 0.076],
      [-0.013, 0.053, 0.062],
      [0.038, 0.044, 0.048],
    ],
    9,
  );
  cylinder(lower, leather, 0, -0.263, 0, 0.049, 0.054, 0.056);
  cylinder(lower, gold, 0, -0.278, 0, 0.051, 0.008);
  egg(lower, s, 0, -0.351, 0.009, 0.05, 0.086, 0.059, true);
  for (let i = 0; i < 4; i++)
    egg(
      lower,
      s,
      -a * 0.011,
      -0.398 + 0.005 * i,
      0.048 - 0.026 * i,
      0.032,
      0.046,
      0.018,
      true,
    );
  egg(
    lower,
    s,
    -a * 0.037,
    -0.35,
    0.056,
    0.023,
    0.047,
    0.023,
    true,
  ).rotation.x = -0.4;
  batch(lower);
  return { joint, fore, a };
}
function leg(root, a, s, spread) {
  const hip = group(root, a * spread, 0, 0),
    thigh = group(hip);
  profile(
    thigh,
    s,
    [
      [-0.454, 0.066, 0.063],
      [-0.383, 0.077, 0.085, 0, 0.008],
      [-0.225, 0.093, 0.096, 0, 0.001],
      [-0.15, 0.086, 0.084],
      [-0.106, 0.065, 0.069],
    ],
    10,
  );
  batch(thigh);
  const knee = group(hip, 0, -0.416, 0),
    shin = group(knee);
  profile(
    shin,
    s,
    [
      [-0.421, 0.051, 0.055],
      [-0.32, 0.049, 0.059],
      [-0.198, 0.074, 0.083, 0, -0.019],
      [-0.132, 0.08, 0.09, 0, -0.016],
      [-0.048, 0.065, 0.073],
      [0.022, 0.067, 0.067],
    ],
    9,
  );
  for (const [y, r, h] of [
    [-0.21, 0.084, 0.04],
    [-0.255, 0.074, 0.018],
    [-0.355, 0.062, 0.028],
    [-0.39, 0.061, 0.033],
  ])
    cylinder(shin, belt, 0, y, -0.009, r, h, r * 1.04, 10);
  for (const sign of [-1, 1])
    rod(
      shin,
      leather,
      [0.051 * sign, -0.365, 0.031],
      [-0.045 * sign, -0.23, 0.06],
      0.012,
    );
  batch(shin);
  const foot = group(knee, 0, -0.412, 0);
  profile(
    foot,
    sole,
    [
      [-0.098, 0.083, 0.155, 0, 0.065],
      [-0.072, 0.084, 0.156, 0, 0.065],
    ],
    10,
  );
  profile(
    foot,
    s,
    [
      [-0.073, 0.078, 0.147, 0, 0.064],
      [-0.045, 0.078, 0.145, 0, 0.064],
      [-0.009, 0.064, 0.102, 0, 0.018],
      [0.025, 0.048, 0.055],
    ],
    10,
  );
  for (const z of [0.055, 0.134])
    line(
      foot,
      belt,
      [
        [-0.074, -0.069, z],
        [-0.058, -0.023, z],
        [0, z > 0.1 ? -0.019 : 0.009, z],
        [0.058, -0.023, z],
        [0.074, -0.069, z],
      ],
      0.018,
    );
  batch(foot);
  return { hip, knee, foot, a };
}
function tunic(g, c, trim, w, d) {
  profile(
    g,
    c,
    [
      [-0.258, w * 1.21, d * 1.17],
      [-0.216, w * 1.17, d * 1.16],
      [-0.102, w * 1.09, d * 1.1, 0, 0, 0.06],
      [0.117, w * 0.86, d * 0.89],
    ],
    16,
  );
  const path = (i, y) => [sin(tau * i) * w * 1.214, y, cos(tau * i) * d * 1.19];
  for (let i = 0; i < 20; i++) {
    const coords = [
      [0, 0],
      [0.82, 0],
      [0.82, 1],
      [0.32, 1],
      [0.32, 0.47],
      [0.54, 0.47],
    ];
    for (let j = 1; j < coords.length; j++) {
      const [x1, y1] = coords[j - 1],
        [x2, y2] = coords[j],
        u = i / 20;
      const p = (x, y) => path(u + x / 20, -0.232 + y * 0.041);
      faces(g, trim, [
        p(x1, y1),
        p(x2 + 0.11, y2),
        p(x1, y1 + 0.18),
        p(x1, y1 + 0.18),
        p(x2 + 0.11, y2),
        p(x2 + 0.11, y2 + 0.18),
      ]);
      if (x1 === x2)
        faces(g, trim, [
          p(x1, y1),
          p(x1 + 0.11, y1),
          p(x2, y2),
          p(x2, y2),
          p(x1 + 0.11, y1),
          p(x2 + 0.11, y2),
        ]);
    }
  }
}
export function citizen(parent, look = {}) {
  const config = { ...initial, ...look },
    { build: b, form: f, style, beard, outfit } = config;
  const {
    skin: s,
    cloth: c,
    hair,
    scarf: r,
  } = Object.fromEntries(
    Object.keys(palettes).map((k) => [k, palettes[k][config[k]]]),
  );
  const root = group(parent),
    model = group(root),
    pelvis = group(model, 0, 0.924),
    torso = group(pelvis),
    upper = group(torso);
  const scale = [1.08, 1, 0.895][b] * (f ? 0.956 : 1);
  model.scale.setScalar(scale);
  const w = [0.184, 0.22, 0.277][b] * (f ? 1.06 : 1),
    d = [0.143, 0.159, 0.193][b],
    shoulder = [0.214, 0.273, 0.34][b] * (f ? 0.85 : 1);
  profile(
    upper,
    c,
    [
      [0.042, w * 0.89, d],
      [0.14, w * 0.86, d * 0.9],
      [0.202, w * 0.99, d * 1.07, 0, 0, 0.07],
      [0.27, w * 0.93, d],
      [0.396, shoulder * 0.96, d * 1.12, 0, f ? 0.037 : 0.006],
      [0.475, shoulder, d * 1.04],
      [0.568, shoulder * 0.96, d * 0.8],
      [0.611, 0.117, 0.104],
    ],
    12,
  );
  cylinder(upper, s, 0, 0.624, 0, 0.082, 0.178, 0.076);
  profile(
    upper,
    belt,
    [
      [0.077, w * 0.947, d * 1.005],
      [0.144, w * 0.928, d * 0.972],
    ],
    14,
  );
  box(upper, gold, 0, 0.11, d, 0.085, 0.056, 0.021);
  box(upper, belt, 0, 0.11, d + 0.014, 0.055, 0.031, 0.011);
  const skirt = group(pelvis);
  tunic(skirt, c, r, w, d);
  batch(skirt);
  const hem = skirt.children[0].geometry.attributes.position,
    rest = hem.array.slice();
  // Follow the two thighs independently below the belt. The edge trim is
  // deformed by the same transform so it stays sewn against the linen.
  function drape() {
    const [l, r] = legs.map(({ hip }) => -hip.rotation.x);
    for (let i = 0; i < rest.length; i += 3) {
      const x = rest[i],
        y = rest[i + 1],
        z = rest[i + 2];
      const side = clamp(0.5 + x / (w * 1.39), 0, 1);
      const reach = clamp((0.103 - y) / 0.32, 0, 1);
      const lean = (l * (1 - side) + r * side) * reach;
      const flare =
        reach * (0.14 + Math.abs(l - r) * 0.18 + (b === 0 ? 0.09 : 0));
      const span = z * (1 + flare);
      hem.array[i] = x * (1 + reach * (b === 0 ? 0.18 : 0.075));
      hem.array[i + 1] = y * cos(lean) + span * sin(lean);
      hem.array[i + 2] = span * cos(lean) - y * sin(lean);
    }
    hem.needsUpdate = true;
  }
  if (outfit === 0) {
    for (const side of [-1, 1]) {
      const strap = group(upper);
      const points = [
        [-shoulder * 0.72, 0.569, d * 0.66],
        [-shoulder * 0.45, 0.45, d * 1.19 + (f && side > 0 ? 0.037 : 0)],
        [-0.01, 0.334, d * 1.163 + (f && side > 0 ? 0.032 : 0)],
        [w * 0.59, 0.17, d * 0.975],
        [w * 0.99, 0.076, d * 0.19],
      ];
      for (let i = 1; i < points.length; i++) {
        const [x, y, z] = points[i - 1],
          [X, Y, Z] = points[i],
          A = [x - 0.022, y - 0.014, z],
          B = [x + 0.022, y + 0.014, z],
          C = [X + 0.022, Y + 0.014, Z],
          D = [X - 0.022, Y - 0.014, Z];
        faces(strap, belt, [A, D, B, B, D, C]);
      }
      strap.scale.z = side;
    }
    const pouch = group(upper, w * 1.13, 0.001, -0.053, 1.24);
    box(pouch, belt, 0, 0, 0, 0.208, 0.192, 0.083);
    box(pouch, leather, 0, 0.043, 0.022, 0.219, 0.11, 0.084).rotation.x = -0.13;
    box(pouch, belt, 0, -0.001, 0.071, 0.046, 0.105, 0.019);
    box(pouch, gold, 0, -0.024, 0.083, 0.044, 0.031, 0.012);
  }
  if (outfit !== 1) {
    profile(
      upper,
      r,
      [
        [0.428, shoulder * 0.29, d * 1.22, -0.045, 0.018],
        [0.496, shoulder * 0.984, d * 1.32],
        [0.566, shoulder * 1.116, d * 1.14],
        [0.636, 0.181, 0.15],
        [0.65, 0.123, 0.105],
      ],
      12,
    ).rotation.z = 0.036;
    for (const a of [-1, 1])
      rod(
        upper,
        tone(r, 1.11),
        [-0.014, 0.448, d * 1.22],
        [a * shoulder * 0.82, 0.587, 0.09],
        0.033,
        0.038,
      );
    egg(
      upper,
      gold,
      shoulder * 0.65,
      0.565,
      d * 1.087,
      0.043,
      0.045,
      0.021,
      true,
    );
    egg(upper, "#ffd676", shoulder * 0.65, 0.571, d * 1.1, 0.029, 0.03, 0.012);
  }
  batch(upper);
  const tail = group(torso, shoulder * 0.51, 0.561, -d * 0.88);
  if (outfit !== 1) {
    const l = outfit === 2 ? 0.78 : 0.39;
    profile(
      tail,
      r,
      [
        [
          -l,
          outfit === 2 ? 0.298 : 0.094,
          0.034,
          outfit === 2 ? -0.129 : 0.073,
          -0.151,
        ],
        [
          -l * 0.43,
          outfit === 2 ? 0.23 : 0.083,
          0.041,
          outfit === 2 ? -0.1 : 0.02,
          -0.095,
        ],
        [0.034, 0.07, 0.061],
      ],
      8,
    );
    batch(tail);
  }
  const skull = group(torso, 0, 0.789, 0.021);
  skull.scale.setScalar([0.936, 1, 1.14][b]);
  head(skull, { skin: s, hair, style, beard, form: f });
  batch(skull);
  const arms = [-1, 1].map((a) => limb(torso, a, s, c, shoulder * 0.99));
  const legs = [-1, 1].map((a) => leg(pelvis, a, s, w * 0.53));
  const shade = shadow(root, 0, 0.018, 0, 1.08, 0.641);
  let phase = 0,
    blend = 0,
    run = 0;
  // Distance drives stride. Solve each two-link leg from its ankle target.
  // During stance the foot moves backwards at ground speed.
  function animate(t, dt, dist = 0, sprint = false, wave = false) {
    const follow = 1 - Math.exp(-15 * dt);
    blend += ((dist > 0.00001 ? 1 : 0) - blend) * follow;
    run += ((sprint ? 1 : 0) - run) * follow;
    const m = blend,
      k = run * m,
      stride = 1.34 + 0.67 * run,
      stance = 0.57 - run * 0.18;
    phase = (phase + dist / (scale * stride)) % 1;
    const swing = cos(phase * tau),
      breath = sin(t * 2.45);
    const height =
      0.917 +
      breath * 0.004 * (1 - m) +
      m * (-0.037 * cos((phase - 0.03) * tau * 2) - 0.057) +
      k * (-0.027 * cos((phase - 0.03) * tau * 2) + 0.024);
    pelvis.position.y = height;
    pelvis.rotation.y = 0.101 * swing * m;
    pelvis.position.x = 0.029 * m * sin(phase * tau);
    torso.rotation.set(
      0.025 + 0.086 * m + 0.16 * k,
      -m * 0.255 * swing + sin(t * 1.3) * 0.024,
      0.025 * m * sin(phase * tau),
    );
    skull.rotation.set(
      -0.045 - 0.081 * m - 0.09 * k + cos(t * 2) * 0.022,
      0.137 * m * swing + 0.125 * (1 - m) * sin(t * 0.87),
      -0.026,
    );
    tail.rotation.x =
      0.09 + 0.31 * m + 0.34 * k + 0.064 * sin(t * 4 + phase * tau);

    for (const { a, joint, fore } of arms) {
      joint.rotation.x =
        -a * cos((phase - 0.04) * tau) * m * (0.478 + 0.25 * k) +
        0.078 +
        0.45 * k;
      joint.rotation.z =
        a * (0.153 + (f ? 0.093 : 0) + 0.027 * b + 0.021 * breath) -
        0.015 * swing;
      fore.rotation.x =
        -0.211 - 0.18 * m - 0.897 * k + 0.157 * a * swing * m + 0.029 * breath;
      if (wave && a === -1) {
        joint.rotation.z = -1.33;
        fore.rotation.z = -1.42 + sin(t * 10) * 0.31;
        fore.rotation.x = -0.35;
      }
    }
    for (const { a, hip, knee, foot } of legs) {
      const p = (phase + (a > 0 ? 0.5 : 0)) % 1,
        u = clamp((p - stance) / (1 - stance), 0, 1);
      const z =
        m *
          stride *
          (p < stance ? stance / 2 - p : stance * (u * u * (3 - 2 * u) - 0.5)) +
        0.042 * a * (1 - m);
      const lift = sin(pi * u) ** 2 * (0.095 + 0.219 * run) * m;
      const y = height - 0.098 - lift;
      const bend = 2 * Math.acos(clamp(Math.hypot(y, z) / 0.828, 0.1, 1));
      hip.rotation.x = -Math.atan2(z, y) - bend / 2;
      hip.rotation.z = a * (0.056 * (1 - m) + 0.007);
      knee.rotation.x = bend;
      foot.rotation.x = -hip.rotation.x - bend + sin(tau * u) * 0.336 * m;
      foot.rotation.y = a * 0.114;
    }
    drape();
    shade.scale.x = 1 + 0.29 * m;
  }
  animate(0, 0);
  return { root, animate, height: scale * 2.01 };
}
