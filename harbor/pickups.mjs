import { loft, sweep } from "./characters/sculpt.mjs";
import { onGround } from "./arms.mjs";
import { kit } from "./arsenal.mjs";
import * as T from "three";
import {
  group,
  batch,
  egg,
  box,
  rod,
  cylinder,
  faces,
  line,
  shadow,
  V,
  sin,
  cos,
  tau,
  pi,
} from "./shapes.mjs";
import { pigments, coinTier } from "./item-art.mjs";
import { floorY } from "./town.mjs";
import { items, capacity } from "./livelihood.mjs";
import { torchHandle } from "./illumination.mjs";

const {
  brass,
  bronze,
  ash,
  iron,
  flax,
  jade,
  sea,
  pine,
  reef,
  plum,
  rose,
  wine,
  roast,
} = pigments;
const ink = "#352029";
function coins(g, tier) {
  const piles = [
    [[0, 0, 1]],
    [
      [-0.065, -0.027, 1],
      [0.058, 0.048, 1],
    ],
    [
      [-0.093, -0.05, 3],
      [0.09, 0.05, 2],
      [-0.052, 0.09, 1],
    ],
    [
      [-0.098, -0.06, 6],
      [0.094, -0.04, 3],
      [-0.02, 0.093, 2],
    ],
  ][tier];
  for (const [x, z, count] of piles) {
    const stack = group(g, x, 0, z);
    const r = tier ? 0.095 : 0.133;
    for (let i = 0; i < count; i++) {
      cylinder(stack, brass[2], 0, 0.012 + i * 0.027, 0, r, 0.023, r, 14);
      cylinder(
        stack,
        brass[1],
        0,
        0.023 + i * 0.027,
        0,
        r,
        0.006,
        r * 0.97,
        14,
      );
    }
    const y = 0.027 * count;
    cylinder(stack, brass[2], 0, y, 0, r * 0.77, 0.007, r * 0.77, 14);
    egg(stack, brass[0], -0.012, y + 0.006, 0, r * 0.41, 0.009, r * 0.175);
    for (const k of [-1, 1])
      rod(
        stack,
        brass[0],
        [0.012, y + 0.005, 0],
        [0.049, y + 0.005, k * 0.026],
        0.006,
        0.011,
        5,
      );
  }
}
function landingNet(g) {
  const point = (a, r) => [r * cos(a), 0.245 - 0.77 * r, r * sin(a)];
  for (let i = 0; i < 14; i++) {
    const a = (i * tau) / 14;
    for (const r of [0.275, 0.214, 0.145, 0.084]) {
      const u = point(a, r);
      for (const k of [-1, 1])
        rod(g, flax[1], u, point(a + k * 0.266, r - 0.066), 0.008, 0.008, 5);
      rod(g, jade[2], u, point(a + tau / 14, r), 0.013, 0.013, 5);
    }
    if (i % 2 === 0)
      egg(g, iron[2], ...point(a, 0.278), 0.047, 0.036, 0.047, true);
    faces(g, jade[i % 3 ? 2 : 1], [
      point(a, 0.278),
      point(a + tau / 14, 0.278),
      [0, 0.207, 0],
    ]);
  }
  cylinder(g, wine[1], 0, 0.225, 0, 0.059, 0.063, 0.046);
  line(
    g,
    flax[1],
    [
      [0, 0.24, 0],
      [0.081, 0.3, 0],
      [0.134, 0.269, 0],
      [0.101, 0.206, 0],
      [0, 0.244, 0],
    ],
    0.016,
  );
}
function handline(g) {
  const spool = group(g, -0.079, 0.077, -0.035, -0.23);
  box(spool, ash[1], 0, 0, 0, 0.156, 0.063, 0.39);
  for (const end of [-1, 1]) {
    box(spool, ash[2], 0, 0, end * 0.192, 0.197, 0.089, 0.044);
    for (const x of [-1, 1])
      box(spool, ash[1], x * 0.074, 0, end * 0.218, 0.048, 0.071, 0.069);
  }
  for (let i = -3; i <= 3; i++)
    rod(
      spool,
      i % 2 ? flax[0] : flax[1],
      [0, 0, i * 0.04 - 0.02],
      [0, 0, i * 0.04 + 0.018],
      0.097,
      0.099,
      10,
    ).scale.z = 0.71;
  line(
    g,
    flax[1],
    [
      [-0.04, 0.14, 0.01],
      [0.067, 0.063, -0.092],
      [0.131, 0.022, -0.147],
      [0.194, 0.019, -0.112],
      [0.173, 0.019, 0.02],
    ],
    0.008,
  );
  const hook = [
    [0.174, 0.024, -0.036],
    [0.179, 0.024, 0.126],
    [0.137, 0.024, 0.168],
    [0.078, 0.024, 0.158],
    [0.066, 0.024, 0.101],
    [0.084, 0.024, 0.066],
  ];
  line(g, iron[1], hook, 0.016, 0.011);
  rod(g, iron[0], hook.at(-1), [0.11, 0.023, 0.094], 0.018, 0.002);
}
function reed(g) {
  const stick = group(g, 0, 0.041, -0.024);
  rod(stick, brass[1], [-0.456, 0, 0], [0.468, 0, 0], 0.034, 0.012);
  rod(stick, ash[2], [-0.457, 0, 0], [-0.246, 0, 0], 0.044, 0.039);
  for (let i = 0; i < 7; i++) {
    const x = -0.434 + i * 0.143;
    const r = i < 2 ? 0.047 : 0.039 - i * 0.003;
    rod(stick, i < 2 ? brass[1] : ash[3], [x, 0, 0], [x + 0.033, 0, 0], r, r);
  }
  line(
    stick,
    flax[0],
    [
      [0.468, 0, 0],
      [0.37, -0.016, 0.097],
      [0.177, -0.019, 0.131],
      [0.043, 0, 0.121],
    ],
    0.006,
  );
  egg(stick, wine[1], 0, 0.007, 0.118, 0.092, 0.046, 0.043, true);
  rod(
    stick,
    flax[0],
    [0, 0.007, 0.118],
    [0.038, 0.007, 0.118],
    0.048,
    0.044,
    9,
  );
}
function herb(g) {
  for (let i = -1; i <= 1; i++) {
    const stem = group(g, -0.169, 0.021, 0, i * 0.56);
    rod(stem, pine[2], [0, 0.01, 0], [0.385, 0.033, 0], 0.015, 0.008);
    for (let j = 1; j <= 5; j++) {
      const k = j % 2 ? 1 : -1;
      const leaf = group(
        stem,
        0.08 + 0.045 * j,
        0.04 + 0.006 * j,
        k * 0.035,
        k * -0.87,
      );
      egg(leaf, pine[j % 2 ? 1 : 0], 0, 0, 0, 0.066, 0.019, 0.041);
    }
    for (let j = 0; j < 4; j++)
      egg(
        stem,
        plum[1 + (j % 2)],
        0.35 + j * 0.019,
        0.057 + (j % 2) * 0.023,
        0.012 * sin(j * 2),
        0.033,
      );
  }
  rod(g, flax[1], [-0.16, 0.036, 0], [-0.125, 0.036, 0], 0.038, 0.041);
}
function baitJar(g) {
  cylinder(g, bronze[1], 0, 0.099, 0, 0.129, 0.194, 0.18, 14);
  cylinder(g, ash[3], 0, 0.112, 0, 0.167, 0.06, 0.178, 14);
  cylinder(g, flax[1], 0, 0.117, 0, 0.176, 0.021, 0.18, 14);
  cylinder(g, bronze[2], 0, 0.202, 0, 0.187, 0.042, 0.197, 14);
  cylinder(g, ink, 0, 0.223, 0, 0.163, 0.007, 0.163, 14);
  for (const k of [-1, 1]) {
    const worm = group(g, 0, 0, 0, k * 1.47);
    const points = [
      [0.025, 0.237, 0.018],
      [0.057, 0.285, -0.026],
      [0.128, 0.296, -0.038],
      [0.185, 0.251, 0.004],
      [0.216, 0.158, 0.013],
      [0.199, 0.121, 0.075],
      [0.161, 0.134, 0.107],
    ];
    line(worm, rose[1], points, 0.037, 0.021, 7);
    for (const p of points) egg(worm, reef[2], ...p, 0.03);
  }
}
function seafood(g, red, cooked) {
  const palette = cooked ? roast : red ? reef : sea;
  const f = group(g, 0, 0.079, 0);
  f.scale.z = red ? 1.19 : 1;
  // Build a full fish on its flank. Separate facets along the spine
  // and belly preserve the silver flash even from grazing angles.
  const body = [
    [-0.214, 0.026, 0.024],
    [-0.138, 0.064, 0.047],
    [-0.013, 0.098, 0.074],
    [0.113, 0.099, 0.078],
    [0.195, 0.071, 0.06],
    [0.269, 0.015, 0.022],
  ];
  function pt([x, w, h], j) {
    return [x, h * sin((j * tau) / 12), w * cos((j * tau) / 12)];
  }
  for (let j = 0; j < 12; j++)
    for (let i = 1; i < body.length; i++) {
      const a = body[i - 1],
        b = body[i];
      const c =
        j < 2
          ? cooked
            ? flax[1]
            : iron[0]
          : j === 2
            ? cooked
              ? roast[1]
              : red
                ? reef[1]
                : iron[1]
            : j < 5
              ? palette[1]
              : palette[2];
      faces(f, c, [
        pt(a, j),
        pt(a, j + 1),
        pt(b, j),
        pt(b, j),
        pt(a, j + 1),
        pt(b, j + 1),
      ]);
    }
  for (const k of [-1, 1]) {
    faces(f, palette[1], [
      [-0.18, 0.003, 0],
      [-0.302, 0.009, k * 0.088],
      [-0.277, 0.016, 0],
    ]);
    rod(f, palette[2], [-0.2, 0, 0], [-0.302, 0.009, k * 0.088], 0.018, 0.007);
  }
  faces(f, palette[2], [
    [-0.094, 0, -0.061],
    [-0.114, 0.011, -0.148],
    [0.045, 0, -0.08],
  ]);
  egg(f, flax[0], 0.168, 0.054, -0.018, 0.036, 0.017, 0.036, true);
  egg(f, ink, 0.174, 0.069, -0.018, 0.019, 0.008, 0.021, true);
  if (cooked) {
    for (let i = -1; i <= 1; i++)
      line(
        f,
        ash[3],
        [
          [i * 0.063 - 0.024, 0.052, -0.066],
          [i * 0.063, 0.078, 0],
          [i * 0.063 + 0.029, 0.056, 0.065],
        ],
        0.012,
        0.008,
      );
    if (red) {
      const garnish = group(f, 0.056, 0.045, 0.075, -0.58);
      garnish.scale.setScalar(0.49);
      herb(garnish);
    }
  } else
    for (const z of red ? [-0.031, 0.011] : [0])
      line(
        f,
        red ? brass[1] : iron[0],
        [
          [-0.182, 0.035, z * 0.55],
          [-0.081, 0.068, z],
          [0.03, 0.078, z],
          [0.117, 0.077, z],
        ],
        0.008,
      );
}
function octopus(g) {
  for (let j = 0; j < 8; j++) {
    const arm = group(g, 0, 0.032, 0, (j * tau) / 8);
    const points = [
      [0, 0.054, 0],
      [0.121, 0.022, 0.014],
      [0.169, 0.013, 0.053],
      [0.243, 0.007, 0.037],
      [0.249, 0.001, -0.032],
      [0.204, 0.004, -0.044],
    ];
    line(arm, rose[2], points, 0.049, 0.013);
    for (const p of points.slice(1, 4))
      egg(arm, rose[0], p[0], p[1] + 0.025, p[2], 0.016);
  }
  egg(g, rose[1], 0, 0.129, -0.028, 0.141, 0.157, 0.136, true);
  for (const k of [-1, 1]) {
    egg(g, brass[1], k * 0.078, 0.125, 0.085, 0.044, 0.043, 0.034, true);
    egg(g, ink, k * 0.078, 0.129, 0.114, 0.032, 0.015, 0.013);
  }
}
function skewer(g) {
  rod(g, flax[1], [-0.367, 0.067, 0], [0.357, 0.067, 0], 0.017, 0.009);
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.16;
    egg(g, wine[1], x, 0.077, 0, 0.087, 0.079, 0.117, true);
    egg(g, roast[1], x, 0.131, -0.012, 0.067, 0.029, 0.093);
    for (const z of [-0.06, 0.004, 0.06])
      egg(g, rose[0], x, 0.154, z, 0.024, 0.01, 0.023);
    if (i < 1) box(g, pine[1], x + 0.078, 0.069, 0, 0.023, 0.111, 0.134);
  }
}
// A rib chop with an exposed curved bone, a fat cap and an inset eye
// of meat. The same outline and marbling appear in the inventory.
function chop(g, cooked) {
  const bone = cooked ? "#f5d29a" : "#ffefc7";
  sweep(
    g,
    bone,
    [
      [0.017, 0.063, -0.069, 0.045],
      [0.119, 0.068, -0.098, 0.033],
      [0.197, 0.058, -0.122, 0.026],
      [0.233, 0.052, -0.159, 0.033],
      [0.246, 0.052, -0.18, 0.03],
    ],
    10,
  );
  egg(g, bone, 0.248, 0.05, -0.169, 0.035, 0.038, 0.027, true);
  egg(g, bone, 0.225, 0.054, -0.187, 0.032, 0.035, 0.027, true);
  const edge = [
    [-0.179, 0.045],
    [-0.143, 0.112],
    [-0.069, 0.15],
    [0.019, 0.156],
    [0.1, 0.12],
    [0.155, 0.04],
    [0.191, -0.061],
    [0.17, -0.123],
    [0.107, -0.15],
    [0.01, -0.162],
    [-0.09, -0.133],
    [-0.151, -0.077],
    [-0.184, -0.016],
  ];
  const ring = (y, k, light, dx = 0, dz = 0) =>
    edge.map(([x, z]) => [x * k + dx - 0.061, y, z * k + dz, light]);
  loft(g, cooked ? "#863824" : "#b32f40", [
    ring(0.006, 0.87, 0.59),
    ring(0.026, 0.99, 0.83),
    ring(0.085, 1, 1),
    ring(0.104, 0.97, 1.22),
  ]);
  loft(g, cooked ? "#f19a45" : "#ffe2bc", [
    ring(0.072, 1.009, 0.65),
    ring(0.098, 1.01, 1),
    ring(0.12, 0.943, 1.14),
    ring(0.121, 0.79, 0.89, 0.012, -0.014),
  ]);
  loft(g, cooked ? "#bc5720" : "#e25051", [
    ring(0.119, 0.836, 0.68, 0.012, -0.014),
    ring(0.13, 0.8, 1, 0.012, -0.014),
  ]);
  if (cooked) {
    for (const i of [-1, 0, 1]) {
      const x = -0.044 + i * 0.063;
      const z = -0.016 - i * 0.02;
      const d = i === 0 ? 0.092 : 0.064;
      sweep(g, "#65251b", [
        [x - 0.038, 0.131, z - d, 0.003],
        [x, 0.132, z, 0.011],
        [x + 0.037, 0.131, z + d, 0.005],
      ]);
    }
  } else {
    const fat = "#ffc2a3";
    sweep(g, fat, [
      [-0.174, 0.13, 0.032, 0.009],
      [-0.119, 0.13, 0.018, 0.006],
      [-0.052, 0.13, 0.045, 0.009],
      [0.019, 0.13, 0.027, 0.007],
      [0.084, 0.13, -0.046, 0.003],
    ]);
    sweep(g, fat, [
      [-0.122, 0.13, 0.02, 0.006],
      [-0.085, 0.13, -0.023, 0.004],
      [-0.068, 0.13, -0.067, 0.002],
    ]);
    sweep(g, fat, [
      [-0.096, 0.13, -0.137, 0.006],
      [-0.078, 0.13, -0.108, 0.005],
      [-0.041, 0.13, -0.09, 0.003],
      [0.006, 0.13, -0.048, 0.001],
    ]);
    sweep(g, "#a72a3a", [
      [-0.12, 0.13, -0.071, 0.002],
      [-0.047, 0.13, -0.092, 0.005],
      [0.03, 0.13, -0.093, 0.001],
    ]);
  }
}

function tusk(g) {
  // A continuous taper with an ochre root, growth rings and worn tip.
  sweep(
    g,
    "#ffedbf",
    [
      [-0.18, 0.082, -0.048, 0.069, 0.07, 0.54],
      [-0.145, 0.08, -0.011, 0.069, 0.07, 0.75],
      [-0.095, 0.069, 0.035, 0.063, 0.068, 0.89],
      [-0.029, 0.057, 0.068, 0.054, 0.057],
      [0.043, 0.049, 0.076, 0.042, 0.048],
      [0.107, 0.048, 0.059, 0.033, 0.038],
      [0.161, 0.057, 0.021, 0.02, 0.026],
      [0.205, 0.077, -0.047, 0.002, 0.003],
    ],
    12,
    [0, 1, 0],
  );
  const base = V(-0.18, 0.082, -0.048),
    dir = V(0.69, 0, 0.73);
  const at = (d) => base.clone().addScaledVector(dir, d).toArray();
  rod(g, "#b57a49", at(-0.006), at(0.016), 0.079, 0.081, 12);
  rod(g, "#e4b776", at(0.016), at(0.034), 0.081, 0.078, 12);
  rod(g, "#94643d", at(-0.008), at(-0.006), 0.049, 0.05, 12);
  rod(g, "#cd9356", at(0.044), at(0.051), 0.075, 0.075, 12);
}
const models = {
  ...Object.fromEntries(kit.map((id) => [id, (g) => onGround(g, id)])),
  ash(g) {
    egg(g, "#59515a", 0, 0.028, 0, 0.21, 0.043, 0.17);
    egg(g, "#a89e97", -0.023, 0.053, 0, 0.153, 0.076, 0.126);
    for (const [x, y, z, a] of [
      [0, 0.131, 0, 0.4],
      [-0.096, 0.076, 0.072, -0.35],
      [0.11, 0.067, 0.05, 0.7],
    ]) {
      const coal = group(g, x, y, z);
      coal.rotation.set(0.2, a, -0.17);
      box(coal, "#423b43", 0, 0, 0, 0.091, 0.054, 0.068);
      box(coal, "#ff843a", 0, -0.006, 0.034, 0.059, 0.013, 0.006);
      box(coal, "#bcb4ae", -0.008, 0.028, 0, 0.069, 0.007, 0.043);
    }
  },
  pork: (g) => chop(g, false),
  chop: (g) => chop(g, true),
  tusk,
  coin: coins,
  rod: reed,
  line: handline,
  net: landingNet,
  bait: baitJar,
  thyme: herb,
  fish: (g) => seafood(g, false, false),
  mullet: (g) => seafood(g, true, false),
  grilled: (g) => seafood(g, false, true),
  roast: (g) => seafood(g, true, true),
  octopus,
  skewer,
  pearl(g) {
    egg(g, plum[2], 0, 0.097, 0, 0.129, 0.098, 0.127, true);
    egg(g, "#ffb6bd", 0, 0.139, 0, 0.133, 0.13, 0.133, true);
    egg(g, "#fff5e3", 0.028, 0.241, 0.038, 0.052, 0.027, 0.047, true);
  },
  torch(g) {
    // Snuff the pitch when setting it down. The hand socket supplies
    // the live emitter again when a player equips it.
    const torch = torchHandle(g);
    torch.position.set(-0.155, 0.069, 0);
    torch.rotation.z = -pi / 2 + 0.063;
    egg(g, ink, 0.39, 0.108, 0, 0.025, 0.104, 0.109);
  },
};

// Share the actual item geometry with the moving catch. Selection
// volumes and ground shadows belong to the pickup instance only.
export function itemModel(parent, id, tier = 0) {
  const g = group(parent);
  models[id](g, tier);
  return batch(g);
}

// Set the object just outside the player's feet. Save that position
// so picking up one piece never rearranges the others. In a tight
// corner prefer a closer pile to throwing an item through a wall.
export function dropPoint(nav, origin, ground) {
  let best = origin,
    room = -1;
  for (const radius of [0.66, 1.09, 1.52, 1.93]) {
    for (let i = 0; i < 18; i++) {
      const a = 0.41 + i * 2.39996;
      const point = [origin[0] + radius * cos(a), origin[1] + radius * sin(a)];
      if (!nav.clear(origin, point)) continue;
      const gap = Math.min(
        ...ground.map(({ point: [x, z] }) =>
          Math.hypot(x - point[0], z - point[1]),
        ),
      );
      if (gap > 0.61) return point;
      if (gap > room) {
        best = point;
        room = gap;
      }
    }
  }
  return best;
}

// Reuse one static mesh per appearance. The existing target roots must
// stay stable because the ray picker retains them across inventory edits.
export function pickups(scene, register) {
  const cache = new Map();
  const hull = new T.SphereGeometry(1, 10, 7);
  const hidden = new T.MeshBasicMaterial({ visible: false });
  function model(id, tier) {
    const key = id + ":" + tier;
    if (!cache.has(key)) {
      const g = itemModel(null, id, tier);
      const mesh = g.children[0];
      mesh.geometry.computeBoundingBox();
      const bounds = mesh.geometry.boundingBox,
        size = bounds.getSize(V()),
        center = bounds.getCenter(V());
      mesh.position.y = -bounds.min.y;
      const w = Math.max(0.39, size.x),
        d = Math.max(0.38, size.z);
      shadow(g, center.x, 0.001, center.z, w * 1.42, d * 1.48);
      // A forgiving, invisible hit volume covers holes in nets and hooks.
      const touch = new T.Mesh(hull, hidden);
      touch.position.set(center.x, 0.083, center.z);
      touch.scale.set(w * 0.59, Math.max(0.143, size.y * 0.64), d * 0.59);
      g.add(touch);
      cache.set(key, g);
    }
    return cache.get(key);
  }
  const piles = Array.from({ length: capacity }, (_, i) => {
    const root = group(scene);
    root.visible = false;
    return register(
      "drop" + i,
      root,
      { verb: "Take", index: i, reach: 0.64, kind: "pickup" },
      ["pickup"],
    );
  });
  return (s) =>
    piles.forEach((target, i) => {
      const v = s.ground[i],
        root = target.root;
      root.visible = !!v;
      if (!v) {
        root.clear();
        target.model = null;
        return;
      }
      const art = model(v.id, v.id === "coin" ? coinTier(v.qty) : 0);
      if (target.model !== art) {
        root.clear();
        root.add(art.clone());
        target.model = art;
      }
      target.name = items[v.id].name + (v.qty > 1 ? " × " + v.qty : "");
      target.examine = items[v.id].about;
      target.point = v.point.slice();
      const [x, z] = target.point;
      // Align both solid and contact shadow with the hillside.
      const normal = V(
        floorY(x - 0.18, z) - floorY(x + 0.18, z),
        0.36,
        floorY(x, z - 0.18) - floorY(x, z + 0.18),
      ).normalize();
      root.position.set(x, floorY(x, z) + 0.016, z);
      root.quaternion.setFromUnitVectors(V(0, 1, 0), normal);
      root.rotateY(0.48 + 0.43 * sin(9 * x + 5 * z));
    });
}
