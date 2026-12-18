import { grasp } from "./grip.mjs";
import { group, egg, sin, cos } from "../shapes.mjs";
import {
  section,
  sweep,
  leather,
  dark,
  brass,
  tint,
  finish,
} from "./sculpt.mjs";

export const thighLength = 0.416,
  shinLength = 0.412,
  ankleHeight = 0.098;
export function hand(g, a, s) {
  // Thumb opposes four relaxed, slightly curled fingers.
  section(
    g,
    s,
    [
      [-0.092, 0.042, 0.061, -0.003 * a, 0.006, 0.85],
      [-0.071, 0.046, 0.064],
      [-0.029, 0.046, 0.054],
      [0.016, 0.038, 0.041],
    ],
    9,
  );
  for (let i = 0; i < 4; i++) {
    const z = 0.047 - 0.029 * i,
      h = [0.163, 0.177, 0.165, 0.143][i],
      w = i === 3 ? 0.014 : 0.016;
    sweep(
      g,
      s,
      [
        [0.019 * a, -0.069, z, w * 1.36, w, 0.89],
        [0.021 * a, -0.11, z, w * 1.12, w],
        [-0.003 * a, 0.024 - h, z, w, w],
        [-0.034 * a, -h, z + 0.004, w * 0.88, w * 0.86, 0.82],
        [-0.044 * a, -h, z + 0.005, 0.008, 0.009, 0.61],
      ],
      6,
    );
  }
  sweep(
    g,
    s,
    [
      [-0.015 * a, -0.032, 0.02, 0.025, 0.029],
      [-0.029 * a, -0.057, 0.057, 0.028, 0.026],
      [-0.061 * a, -0.093, 0.07, 0.022, 0.02],
      [-0.076 * a, -0.112, 0.048, 0.016, 0.014],
    ],
    7,
  );
}
function sleeve(g, c, a, trim, formal) {
  section(
    g,
    c,
    [
      [-0.122, 0.121, 0.128, 0, 0, 0.69],
      [-0.105, 0.121, 0.127],
      [-0.035, 0.115, 0.13, 0, 0, 1.06],
      [0.041, 0.097, 0.109, -a * 0.038, 0.003, 1],
      [0.053, 0.062, 0.072, -a * 0.069, 0, 0.82],
    ],
    11,
    ([x, y, z, k], t, j, i) => [
      x,
      y + 0.016 * sin(t) * a + (i % 3 === 1 ? 0.012 : 0),
      z,
      k * (i % 4 === 1 ? 0.89 : 1),
    ],
  );
  section(
    g,
    formal ? trim : tint(c, 0.854),
    [
      [-0.126, 0.124, 0.132, 0, 0, 0.71],
      [-0.116, 0.123, 0.131],
      [-0.106, 0.121, 0.127, 0, 0, 1.17],
    ],
    11,
    ([x, y, z, k], t, j, i) => [
      x,
      y + 0.016 * sin(t) * a + (i % 3 === 1 ? 0.012 : 0),
      z,
      k,
    ],
  );
}
export function arm(torso, a, { fit, colors, clothing }) {
  const { skin: s, cloth, scarf } = colors;
  const joint = group(torso, a * fit.shoulder, 0.524, -0.002);
  joint.scale.y = 0.973 + 0.066 * fit.arm;
  const upper = finish(joint, "Upper arm", (g) => {
    section(
      g,
      s,
      [
        [-0.354, 0.036, 0.037, 0, -0.003, 0.84],
        [-0.325, 0.056, 0.056, 0.002 * a, -0.004],
        [-0.277, 0.058, 0.065, -0.007 * a, 0.007],
        [-0.198, 0.076, 0.082, 0.003 * a, 0.014, 1.06],
        [-0.15, 0.083, 0.092, 0.006 * a, 0.003, 0.72],
        [-0.116, 0.084, 0.088, 0, 0, 0.39],
        [-0.015, 0.094, 0.089],
      ],
      10,
      ([x, y, z, k], t, j) => [
        x,
        y + (j > 1 && j < 5 ? 0.025 * sin(t + j * 0.9) : 0),
        z,
        k * (1 + 0.07 * sin(t * 3 + j * 0.8)),
      ],
    );
    sleeve(g, cloth, a, scarf, clothing.top === "bordered");
  });
  upper.scale.set(fit.arm, 1, fit.arm);
  const fore = group(joint, 0, -0.318, 0);
  const lower = finish(fore, "Forearm", (g) => {
    egg(g, s, 0, 0, 0, 0.058, 0.047, 0.058, true);
    section(
      g,
      s,
      [
        [-0.298, 0.039, 0.041],
        [-0.263, 0.042, 0.042, 0.004 * a, 0.002],
        [-0.221, 0.047, 0.051, 0.015 * a, 0.003],
        [-0.119, 0.065, 0.074, 0.022 * a, 0.006],
        [-0.076, 0.076, 0.078, 0.017 * a, 0.005, 1.06],
        [-0.041, 0.069, 0.071, 0.01 * a, 0.004],
        [-0.014, 0.061, 0.06, 0.005 * a, -0.005, 0.9],
        [0.031, 0.047, 0.043, 0, -0.004, 0.86],
      ],
      11,
    );
    if (clothing.top === "apron" || clothing.neck === "mantle") {
      section(
        g,
        leather,
        [
          [-0.275, 0.05, 0.053],
          [-0.162, 0.066, 0.07, 0.014 * a, 0.008],
        ],
        12,
      );
      for (const j of [0, 1, 2])
        egg(
          g,
          brass,
          0.071 * a - j * 0.008 * a,
          -0.18 - j * 0.038,
          0.012,
          0.008,
        );
    }
  });
  lower.scale.set(fit.arm, 1, fit.arm);
  const wrist = group(fore, 0, -0.279, 0.002);
  const palm = finish(wrist, "Hand", (g) => hand(g, a, s));
  palm.scale.set(
    fit.arm * 1.22,
    1.35 * Math.pow(fit.arm, 0.22),
    fit.arm * 1.18,
  );
  return { joint, fore, wrist, a, ...grasp(wrist, palm, a, s, fit) };
}
function laces(g, boot, side) {
  const bands = boot
    ? [
        [0.057, -0.394],
        [0.089, -0.19],
        [0.095, -0.159],
      ]
    : [
        [0.056, -0.392],
        [0.058, -0.318],

        [0.063, -0.263],
      ];
  for (const [r, y] of bands) {
    const t = boot ? 0 : Math.max(0, Math.min(1, (y + 0.312) / 0.106));
    const x = boot
      ? 0
      : side *
        (0.016 * t -
          0.005 * (1 - t) * Math.max(0, 1 - Math.abs(y + 0.312) * 19));
    const z = boot ? (y + 0.39) * -0.065 : -0.012 * t;
    section(
      g,
      leather,
      [
        [y - 0.012, r, r * 1.06, x, z, 0.62],
        [y - 0.008, r + 0.002, r * 1.07, x, z, 0.93],
        [y + 0.012, r + 0.003, r * 1.09, x, z, 1.06],
        [y + 0.015, r + 0.002, r * 1.07, x, z, 0.71],
      ],
      12,
    );
  }
  if (!boot) {
    sweep(
      g,
      dark,
      [
        [0, -0.416, 0.051, 0.011, 0.006],
        [0, -0.321, 0.063, 0.012, 0.007],
        [side * 0.006, -0.26, 0.068, 0.012, 0.006],
      ],
      6,
      [1, 0, 0],
    );
    return;
  }
  for (let a of [-1, 1]) {
    const points = [];
    for (let j = 0; j < 9; j++) {
      const u = j / 8,
        angle = (u - 0.5) * 2.7 * a,
        r = 0.061 + u * (boot ? 0.033 : 0.03) + 0.003 * a;
      points.push([
        sin(angle) * r,
        -0.375 + u * 0.161,
        cos(angle) * r - 0.009 * u,
        0.012,
        0.008,
      ]);
    }
    sweep(g, boot ? dark : leather, points, 6);
  }
}
function sandal(g, s, a, boot) {
  const foot = group(g);
  section(
    foot,
    dark,
    [
      [-0.098, 0.085, 0.162, 0, 0.072, 0.68],
      [-0.09, 0.089, 0.165, 0, 0.072],
      [-0.073, 0.089, 0.165, 0, 0.072, 1.26],
      [-0.067, 0.085, 0.163, 0, 0.072],
    ],
    14,
  );
  section(
    foot,
    boot ? leather : s,
    [
      [-0.07, 0.081, 0.151, 0, 0.068, 0.74],
      [-0.036, 0.08, 0.135, 0, 0.055],
      [-0.006, 0.067, 0.108, 0, 0.018],
      [0.031, 0.049, 0.056],
    ],
    12,
  );
  if (!boot)
    for (let i = 0; i < 5; i++) {
      const r = 0.02 - i * 0.0016;
      egg(
        foot,
        s,
        a * (-0.055 + i * 0.03),
        -0.051,
        0.192 - 0.005 * i,
        r,
        0.02,
        0.044 - i * 0.003,
        true,
      );
    }
  else egg(foot, leather, 0, -0.044, 0.159, 0.084, 0.041, 0.074, true);
  for (const z of [0.019, 0.126]) {
    const h = z > 0.1 ? -0.021 : 0.018;
    sweep(
      foot,
      boot ? dark : leather,
      [
        [-0.079, -0.07, z, 0.026, 0.01],
        [-0.077, h - 0.029, z, 0.026, 0.012],
        [-0.046, h - 0.003, z, 0.026, 0.012],
        [0, h + 0.008, z, 0.026, 0.012],
        [0.046, h - 0.003, z, 0.026, 0.012],
        [0.077, h - 0.029, z, 0.026, 0.012],
        [0.079, -0.07, z, 0.026, 0.01],
      ],
      6,
      [1, 0, 0],
    );
  }
  sweep(
    foot,
    leather,
    [
      [0, 0.028, 0.044, 0.013, 0.006],
      [0, 0.009, 0.087, 0.012, 0.006],
      [0, -0.008, 0.139, 0.013, 0.006],
    ],
    6,
    [0, 1, 0],
  );
  egg(foot, brass, 0, 0.002, 0.113, 0.008, 0.008, 0.009);
}
export function leg(pelvis, a, { fit, colors, footwear }) {
  const s = colors.skin,
    boot = footwear === "boots";
  const hip = group(pelvis, a * fit.hips * 0.53, 0, 0);
  const thigh = finish(hip, "Thigh", (g) => {
    section(
      g,
      s,
      [
        [-0.467, 0.047, 0.052, 0, 0.007, 0.9],
        [-0.427, 0.065, 0.063, 0, 0.015],
        [-0.391, 0.066, 0.075, -a * 0.011, 0.012],
        [-0.337, 0.074, 0.081, -a * 0.006, 0.008, 1.079],
        [-0.264, 0.095, 0.105, 0.013 * a, 0.005, 0.82],
        [-0.173, 0.098, 0.101, 0, 0.006, 0.65],
        [-0.095, 0.071, 0.074, 0, 0, 0.66],
      ],
      11,
    );
  });
  thigh.scale.set(fit.leg, 1, fit.leg);
  const knee = group(hip, 0, -thighLength, 0);
  const shin = finish(knee, "Calf", (g) => {
    section(
      g,
      s,
      [
        [-0.433, 0.05, 0.049],
        [-0.365, 0.046, 0.05],
        [-0.312, 0.043, 0.054, -0.005 * a],
        [-0.206, 0.068, 0.074, 0.017 * a, -0.012],
        [-0.148, 0.078, 0.089, 0.02 * a, -0.021],
        [-0.096, 0.072, 0.077, 0.015 * a, -0.014],
        [-0.041, 0.06, 0.067, 0, -0.005],
        [0.019, 0.059, 0.058, 0, 0, 0.82],
      ],
      10,
      ([x, y, z, k], t, j) => [
        x,
        y + (j > 2 && j < 7 ? 0.014 * sin(t * 2 + j * 0.59) : 0),
        z,
        k * (1 + 0.067 * cos(t * 3 + j * 0.4)),
      ],
    );
    // Knee cap and the offset inside ridge of the calf.
    section(
      g,
      s,
      [
        [-0.055, 0.025, 0.019, -a * 0.005, 0.042, 0.78],
        [-0.026, 0.051, 0.033, 0, 0.047],
        [0.01, 0.055, 0.032, 0, 0.053],
        [0.046, 0.041, 0.023, 0, 0.052],
      ],
      7,
    );
    if (boot)
      section(
        g,
        leather,
        [
          [-0.437, 0.063, 0.063],
          [-0.321, 0.062, 0.064],
          [-0.179, 0.097, 0.098, 0, -0.013],
          [-0.129, 0.1, 0.103, 0, -0.018],
        ],
        12,
      );
    if (footwear !== "low") laces(g, boot, a);
  });
  shin.scale.set(fit.leg, 1, fit.leg);
  const foot = group(knee, 0, -shinLength, 0);
  const shoe = finish(foot, "Footwear", (g) => sandal(g, s, a, boot));
  shoe.scale.set(fit.leg * 0.83 + 0.115, 1, Math.sqrt(fit.leg));
  return { hip, knee, foot, a };
}
