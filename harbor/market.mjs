import { hang } from "./wind.mjs";
import { arch as gate, atArch, atBar, wineBar } from "./town.mjs";
import * as T from "three";
import {
  group,
  box,
  faces,
  egg,
  cylinder,
  profile,
  rod,
  batch,
  pi,
  sin,
  cos,
  clamp,
} from "./shapes.mjs";
import { citizen } from "./citizen.mjs";
import { endings } from "./oracle.mjs";

const stone = "#efd6ad",
  ochre = "#cf9852",
  clay = "#b33421",
  gold = "#ffd071",
  wood = "#713e2c",
  green = "#256461";
const [gateX, gateZ] = gate;
const ease = (x) => x * x * (3 - 2 * x);
function bellArch(scene, blocks, register) {
  const g = group(scene, gateX, 0, gateZ);
  for (const x of [-1.8, 1.8]) {
    blocks.push([x + gateX, gateZ, 0.59]);
    for (const [y, w, h, c] of [
      [0.12, 0.82, 0.24, ochre],
      [0.31, 0.69, 0.15, stone],
      [0.48, 0.56, 0.2, green],
      [2.72, 0.55, 0.13, green],
      [2.84, 0.68, 0.13, stone],
      [2.94, 0.79, 0.09, ochre],
    ])
      box(g, c, x, y, 0, w, h, w);
    cylinder(g, stone, x, 1.6, 0, 0.286, 2.17, 0.238, 12);
    for (let j = 0; j < 12; j++) {
      const t = (j * pi) / 6;
      rod(
        g,
        "#ffeac6",
        [x + 0.267 * cos(t), 0.57, 0.267 * sin(t)],
        [x + 0.226 * cos(t), 2.66, 0.226 * sin(t)],
        0.03,
        0.024,
      );
    }
    for (const h of [0.59, 0.66, 2.56, 2.65])
      cylinder(g, ochre, x, h, 0, h < 1 ? 0.3 : 0.265, 0.055);
  }
  // Adjacent wedge faces share their radial boundary. Rotating rectangular
  // blocks here left overlapping patches on both faces of the arch.
  for (let i = -6; i <= 6; i++) {
    const key = i === 0;
    const edge = (side, outer, z) => {
      const a = (i + side * 0.5) * 0.156;
      const r = 1.99 + outer * (key ? 0.315 : 0.2105);
      return [r * sin(a), 1.78 + r * cos(a), z * (key ? 0.34 : 0.27)];
    };
    const panel = (z) => [
      edge(-1, -1, z),
      edge(1, -1, z),
      edge(1, 1, z),
      edge(-1, 1, z),
    ];
    const front = panel(1),
      back = panel(-1),
      pts = [];
    const quad = (a, b, c, d) => pts.push(a, b, c, a, c, d);
    quad(...front);
    quad(...back.slice().reverse());
    for (let j = 0; j < 4; j++) {
      // Only the keystone has protruding sides at an interior joint.
      if (!key && ((j === 1 && i < 6) || (j === 3 && i > -6))) continue;
      const k = (j + 1) % 4;
      quad(front[k], front[j], back[j], back[k]);
    }
    faces(g, key ? ochre : i % 2 ? "#e5be91" : stone, pts);
  }
  box(g, wood, 0, 3.04, 0, 4, 0.116, 0.27);
  box(g, green, 0, 3.14, 0, 4.12, 0.098, 0.33);
  box(g, gold, 0, 3.16, 0.17, 4.1, 0.025, 0.022);
  egg(g, green, 0, 3.78, 0.36, 0.226, 0.226, 0.047, true);
  for (const a of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      egg(
        g,
        gold,
        a * (0.19 + i * 0.069),
        3.77 + i * 0.063,
        0.39,
        0.129,
        0.037,
        0.026,
      ).rotation.z = a * 0.38;
  }
  box(g, gold, 0, 3.78, 0.417, 0.145, 0.145, 0.026).rotation.z = pi / 4;
  for (let j = -5; j <= 5; j++) {
    if (!j) continue;
    const t = j * 0.156;
    box(
      g,
      ochre,
      1.996 * sin(t),
      1.78 + 1.996 * cos(t),
      0.275,
      0.061,
      0.061,
      0.024,
    ).rotation.z = pi / 4 - t;
  }
  batch(g);
  const bells = [];
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.685;
    const pendulum = group(g, x, 3.04, 0.09);
    cylinder(pendulum, wood, 0, -0.163, 0, 0.019, 0.33);
    egg(pendulum, gold, 0, -0.28, 0, 0.066);
    profile(
      pendulum,
      "#c77626",
      [
        [-0.66, 0.207],
        [-0.595, 0.174],
        [-0.56, 0.145],
        [-0.37, 0.114],
        [-0.326, 0.064],
      ],
      16,
    );
    for (const h of [-0.64, -0.6, -0.389])
      cylinder(
        pendulum,
        gold,
        0,
        h,
        0,
        h < -0.62 ? 0.22 : h < -0.5 ? 0.185 : 0.126,
        0.027,
      );
    cylinder(pendulum, wood, 0, -0.665, 0, 0.182, 0.02);
    egg(pendulum, ochre, 0, -0.703, 0, 0.056);
    batch(pendulum);
    const cord = group(pendulum);
    cylinder(cord, clay, 0, -0.871, 0, 0.018, 0.335);
    cylinder(cord, clay, 0, -1.05, 0, 0.057, 0.142, 0.028);
    egg(cord, gold, 0, -0.97, 0, 0.049);
    batch(cord);
    const wrap = group(g, x, 2.52, 0.09);
    for (const y of [-0.03, 0.033]) cylinder(wrap, green, 0, y, 0, 0.17, 0.066);
    box(wrap, gold, 0, 0, 0.175, 0.076, 0.076, 0.02).rotation.z = pi / 4;
    batch(wrap);
    bells.push({ pendulum, wrap, cord });
  }
  register(
    "arch",
    g,
    {
      name: "Bell arch",
      examine:
        "Four bronze bells. Each cord runs through the eyes of the bells beside it.",
      verb: "Check",
      landing: atArch(0.88, 1.39),
      lines: [
        "A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end.",
      ],
    },
    ["inspect"],
    { bounds: new T.Box3().setFromObject(g) },
  );

  return bells;
}
function shrine(scene, blocks, register, lights) {
  const g = group(scene, gateX - 0.32, 0, gateZ - 2.42);
  blocks.push([...atArch(-0.32, -2.42), 0.87, 0.6]);
  for (const [y, w, h, c] of [
    [0.1, 1.5, 0.2, ochre],
    [0.58, 1.19, 0.78, green],
    [1, 1.38, 0.11, ochre],
    [1.1, 1.48, 0.12, stone],
  ])
    box(g, c, 0, y, 0, w, h, 0.61);
  box(g, gold, 0, 0.58, 0.32, 0.26, 0.26, 0.02).rotation.z = pi / 4;
  cylinder(g, stone, 0, 1.35, 0, 0.21, 0.375, 0.26);
  egg(g, stone, 0, 1.64, 0, 0.221, 0.261, 0.209, true);
  egg(g, ochre, 0, 1.815, 0, 0.36, 0.095, 0.28, true);
  egg(g, gold, 0, 1.91, 0, 0.19, 0.12, 0.18);
  // Nose, curls, ears, fillets and the two wings of the traveller’s cap.
  egg(g, ochre, 0, 1.609, 0.209, 0.041, 0.07, 0.043);
  for (const k of [-1, 1]) {
    egg(g, stone, 0.203 * k, 1.622, 0, 0.041, 0.066, 0.045);
    for (let j = 0; j < 3; j++)
      egg(
        g,
        gold,
        k * (0.29 + j * 0.044),
        1.92 + 0.064 * j,
        0,
        0.038,
        0.133,
        0.058,
      ).rotation.z = -k * 0.76;
    egg(g, ochre, k * 0.077, 1.694, 0.194, 0.07, 0.015, 0.015);
    for (let j = 0; j < 4; j++)
      egg(
        g,
        "#d2a371",
        k * (0.04 + j * 0.05),
        1.762 - j * j * 0.014,
        0.164 - j * 0.021,
        0.051,
        0.064,
        0.061,
      );
    for (let j = 0; j < 4; j++)
      box(
        g,
        ochre,
        k * (0.265 + j * 0.084),
        0.584,
        0.322,
        0.045,
        0.071,
        0.024,
      ).rotation.z = 0.785;
  }
  for (let j = 0; j < 7; j++)
    cylinder(
      g,
      gold,
      0.33 * cos(j * 1.83),
      1.165,
      0.14 + 0.086 * sin(j),
      0.044,
      0.014,
    );

  for (const a of [-1, 1]) {
    egg(g, stone, a * 0.247, 1.94, 0, 0.055, 0.18, 0.064).rotation.z =
      -a * 0.62;
    egg(g, wood, a * 0.077, 1.65, 0.19, 0.024, 0.018, 0.016);
    egg(g, clay, a * 0.52, 1.22, 0.09, 0.163, 0.086, 0.147);
  }
  batch(g);
  for (const a of [-1, 1]) {
    lights.flame(
      group(g, a * 0.52, 1.29, 0.09),
      0.226,
      0.155,
      1.14,
      2.92,
      true,
    );
  }
  register(
    "hermes",
    g,
    {
      name: "Hermes of the market",
      examine: "Two oil lamps burn at the feet of a small, winged god.",
      verb: "Read",
      lines: [
        "Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine.",
      ],
    },
    ["inspect"],
    { landing: atArch(-1.49, -1.92) },
  );
}
function counter(scene, blocks, register) {
  const g = group(scene, wineBar[0], 0, wineBar[1], pi);
  blocks.push([...wineBar, 1.63, 0.54]);
  box(g, wood, 0, 0.51, 0, 2.62, 1, 0.52);
  for (let i = -6; i <= 6; i++)
    box(
      g,
      i % 2 ? "#9f5935" : "#b16a37",
      i * 0.2,
      0.51,
      0.26,
      0.185,
      0.97,
      0.046,
    );
  box(g, ochre, 0, 1.04, 0, 2.82, 0.099, 0.644);
  for (const x of [-1.24, 1.24]) {
    cylinder(g, wood, x, 1.22, 0, 0.061, 2.44);
    box(g, wood, x, 2.578, -0.294, 0.085, 0.092, 1.81).rotation.x = 0.254;
    rod(g, wood, [x, 1.94, 0], [x, 2.72, -0.96], 0.042);
    rod(g, wood, [x, 1.99, 0], [x * 0.69, 2.39, 0], 0.038);
    egg(g, gold, x, 2.365, 0.056, 0.039);
    for (const y of [0.16, 0.84, 2.27])
      cylinder(g, ochre, x, y, 0, 0.081, 0.08);
  }
  box(g, wood, 0, 2.402, 0, 2.89, 0.102, 0.1);
  for (const z of [-1.14, 0.53])
    box(g, wood, 0, 2.57 - (z + 0.294) * 0.26, z, 2.96, 0.066, 0.074);
  const flap = group(g);
  for (let i = -6; i <= 6; i++) {
    const c = i % 2 ? green : stone;
    box(g, c, i * 0.234, 2.68, -0.294, 0.234, 0.07, 1.87).rotation.x = 0.254;
    const hem = (k, t) => [
      (i + k / 6 - 0.5) * 0.234,
      2.479 - t * (0.257 + 0.087 * sin((k * pi) / 6)),
      0.62 + 0.022 * t,
    ];
    for (let k = 0; k < 6; k++) {
      for (const [u, v, color] of [
        [0, 0.91, c],
        [0.91, 0.958, ochre],
        [0.958, 1, c],
      ]) {
        const a = hem(k, u),
          b = hem(k + 1, u),
          d = hem(k, v),
          e = hem(k + 1, v);
        faces(flap, color, [a, b, d, d, b, e]);
      }
    }
  }
  hang(flap, 2.479, 1.2);
  for (const x of [-0.978, -0.636, 0.574, 0.958]) {
    const jar = group(g, x, 1.1, 0.04);
    profile(jar, x < 0 ? clay : green, [
      [0, 0.078],
      [0.18, 0.137],
      [0.24, 0.06],
      [0.31, 0.061],
    ]);
    cylinder(jar, gold, 0, 0.31, 0, 0.076, 0.032);
    cylinder(jar, stone, 0, 0.165, 0, 0.136, 0.027);
    cylinder(jar, "#592324", 0, 0.327, 0, 0.057, 0.01);
    for (const a of [-1, 1])
      rod(jar, ochre, [a * 0.069, 0.298, 0], [a * 0.135, 0.178, 0], 0.016);
  }
  for (let i = 0; i < 14; i++)
    egg(
      g,
      i % 2 ? "#683858" : "#953752",
      -0.284 + 0.113 * cos(i * 4),
      1.141 + 0.057 * sin(i),
      0.098 + 0.095 * sin(i * 3),
      0.055,
    );
  batch(g);
  register(
    "counter",
    g,
    {
      name: "Wine bar",
      examine: "A notice on the counter reads ‘Lease to let. See Damaris.’",
      verb: "Inspect",
      landing: atBar(0.08, -0.92),
      lines: ["Two cups on the counter. One’s still warm."],
    },
    ["inspect"],
  );
}
export function market(scene, blocks, register, targets, lights) {
  const bells = bellArch(scene, blocks, register);
  shrine(scene, blocks, register, lights);
  counter(scene, blocks, register);
  const boy = citizen(scene, {
    expression: 4,
    build: 0,
    style: 0,
    outfit: 1,
    hair: 1,
    cloth: 5,
    beard: 0,
  });
  boy.root.scale.setScalar(0.61);
  boy.sockets.head.scale.setScalar(1.29);
  boy.root.position.set(gateX + 3.01, 0, gateZ + 1.78);
  boy.root.rotation.y = -1.54;
  const basket = group(scene, gateX + 2.51, 0.85, gateZ + 1.77);
  cylinder(basket, ochre, 0, 0, 0, 0.113, 0.161, 0.25);
  for (let i = 0; i < 12; i++)
    egg(
      basket,
      "#90334d",
      0.148 * cos(i * 2),
      0.099 + i * 0.005,
      0.15 * sin(i * 2),
      0.073,
    );
  batch(basket);
  // The tray rests on a small folding stand. Two loose figs travel between
  // the customer and the seller during the ritual.
  const stand = group(basket);
  for (const x of [-0.107, 0.107])
    for (const a of [-1, 1])
      rod(stand, wood, [x, -0.85, a * 0.17], [x, -0.055, -a * 0.119], 0.031);
  cylinder(stand, wood, 0, -0.036, 0, 0.226, 0.063);
  batch(stand);
  const fruit = group(basket);
  for (const x of [-0.036, 0.047])
    egg(fruit, "#743557", x, 0, 0, 0.055, 0.069, 0.055, true);
  batch(fruit);
  const get = (id) => targets.get(id);
  function place(id, x, z, yaw) {
    const a = get(id);
    a.x = x;
    a.z = z;
    a.yaw = yaw;
    a.point = [x, z];
    a.root.position.set(x, 0, z);
    a.root.rotation.y = yaw;
  }
  function arrange(s, found = false) {
    for (const actor of [get("Nikos"), get("Ione"), boy]) actor.face.reset();
    const bar = ["sale", "signed"].includes(s.stage);
    const lease = s.stage === "lease",
      finished = endings[s.stage];
    get("arch").verb = ["ready", "bells"].includes(s.stage) ? "Tend" : "Check";
    get("Bion").role = finished?.role ?? "Quay porter";
    get("Bion").landing = bar ? atBar(-0.77, -0.94) : null;
    get("Damaris").landing = finished ? null : atBar(0.08, -0.92);
    place(
      "Damaris",
      ...(finished ? [-2.43, -3.99, -1.27] : [...atBar(0.04, 0.81), pi]),
    );
    get("Doros").root.visible = true;
    get("Nikos").glance = 0;
    get("Nikos").directed = false;
    place(
      "Bion",
      ...(bar
        ? [...atBar(-0.75, 0.75), pi]
        : finished
          ? [-3.68, -3.94, 1.25]
          : s.stage !== "offer" && found
            ? [...atArch(2.38, -0.34), -0.74]
            : [1.58, -2.74, -0.37]),
    );
    place(
      "Nikos",
      ...(lease
        ? [...atBar(1.28, -0.95), -2]
        : finished
          ? [-5.013, -4.719, 0.9]
          : ["public", "figs"].includes(s.stage)
            ? [...atArch(-0.21, 1.18), 1.2]
            : [...atArch(-0.15, -1.39), pi]),
    );
    const archScene = ["public", "figs"].includes(s.stage);
    place(
      "Ione",
      ...(archScene ? [...atArch(2.17, 1.78), 1.57] : [15.46, 7.11, -2.479]),
    );
    basket.visible = boy.root.visible = archScene;
    get("counter").examine = bar
      ? "The notice about the lease is gone. Someone has put out two clean cups."
      : "A faded price list is nailed to the counter.";
    get("Damaris").role = finished ? "Former landlady" : "Landlady";
    get("counter").verb = lease
      ? "Witness lease at"
      : bar
        ? "Visit"
        : "Inspect";
    get("counter").landing = bar ? atBar(-0.77, -0.94) : atBar(0.08, -0.92);
  }
  // During the ritual all movement uses elapsed time and distance, just like
  // ordinary travel. The camera and gesture can be skipped at any point.
  function procession(t, dt, acting = true) {
    const a = get("Nikos"),
      p = a.root.position;
    a.directed = true;
    get("Doros").root.visible = false;
    const u = clamp((t - 1.15) / 2.44, 0, 1),
      v = clamp((t - 0.28) / 0.83, 0, 1);
    const z = gateZ - 1.39 + 2.57 * ease(u);
    a.root.rotation.y =
      pi * (1 - ease(v)) + 1.2 * ease(clamp((t - 3.49) / 0.83, 0, 1));
    a.animate(t, dt, Math.abs(z - p.z));
    p.z = z;
    a.point[1] = z;
    a.coverEars(
      ease(clamp(t / 0.8, 0, 1)) * (1 - ease(clamp((t - 3.5) / 0.62, 0, 1))),
    );
    const i = get("Ione");
    i.root.visible = basket.visible = boy.root.visible = true;
    i.root.position.set(gateX + 2.17, 0, gateZ + 1.78);
    i.point = atArch(2.17, 1.78);
    i.root.rotation.y = 1.57;
    boy.animate(t, dt, 0);
    // Absolute time keeps skip and replay deterministic. Release all
    // three faces before the dialogue at the end of the procession.
    if (acting) {
      const beat = (start, stop) =>
        ease(clamp((t - start) / 0.28, 0, 1)) *
        ease(clamp((stop - t) / 0.32, 0, 1));
      a.face.react("wary", beat(0.08, 4.48));
      boy.face.react("down", beat(1.35, 3.86));
      i.face.react("startled", beat(2.4, 4.48));
    }
    const give = ease(clamp((t - 1.6) / 0.85, 0, 1));
    const returnFig = ease(clamp((t - 3.1) / 1.15, 0, 1));
    boy.reachForward(1 - give * 0.74 + returnFig * 0.42);
    i.reachForward(0.15 + returnFig * 0.72);
    fruit.position.set(
      0.26 * (1 - give) + 0.09 * returnFig,
      0.17 + 0.094 * returnFig - 0.154 * (1 - give),
      0.072,
    );
    i.sockets.head.rotation.x = 0.25;
    boy.sockets.head.rotation.x = -0.19;
  }
  function animate(t, dt, bits) {
    bells.forEach(({ pendulum, wrap, cord }, i) => {
      const loose = !!(bits & (1 << i));
      wrap.visible = !loose;
      pendulum.rotation.z = loose ? 0.19 * sin(t * 4.7 + i * 2) : 0;
      cord.visible = loose;
    });
  }
  return { arrange, procession, animate, bells };
}
