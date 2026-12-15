import {
  group,
  egg,
  box,
  cyl,
  beam,
  face,
  bake,
  pot,
  flame,
  pi,
  wood,
  oak,
  stone,
  white,
  gold,
  red,
  iron,
  clay,
  dark,
} from "./art.mjs";
export const skins = ["#e9ac75", "#b97547", "#ffcd97", "#8b4e32", "#643722"],
  hairs = ["#46251b", "#24191a", "#bf612b", "#eaa846", "#e2d6bb"],
  cloth = ["#b52521", "#215990", "#187765", "#773e91", "#e4982e", "#faf0d2"];
const bronze = "#b37630";
export function actor(parent, key, look = {}, gear = {}) {
  let root = group(parent),
    body = group(root),
    arms = [],
    legs = [],
    user = key === "player",
    boss = key === "boss",
    animal = key === "boar" || key === "croc";
  if (animal) {
    const pig = key === "boar",
      c = pig ? "#723f30" : "#457054";
    if (pig) {
      egg(body, c, 0, 0.68, 0, 0.54, 0.6, 1);
      egg(body, oak, 0, 0.62, 0.74, 0.43, 0.44, 0.56);
      egg(body, "#b56c57", 0, 0.48, 1.14, 0.27, 0.16, 0.18);
      for (let k of [-1, 1]) {
        egg(body, oak, k * 0.27, 0.98, 0.76, 0.11, 0.24, 0.12, true);
        beam(body, white, [k * 0.22, 0.4, 1.03], [k * 0.3, 0.62, 1.15], 0.071, 0.01);
        egg(body, dark, k * 0.28, 0.71, 1.02, 0.056);
      }
    } else {
      egg(body, c, 0, 0.42, 0, 0.6, 0.43, 1.22);
      egg(body, c, 0, 0.43, 1, 0.42, 0.26, 0.92);
      box(body, white, 0, 0.39, 1.48, 0.59, 0.087, 0.65);
      beam(body, c, [0, 0.38, -0.7], [0.19, 0.14, -2.1], 0.39, 0.012);
      for (let i = -5; i <= 3; i++)
        egg(body, "#304835", 0, 0.75 - i * i * 0.012, i * 0.22, 0.126, 0.22, 0.12, true);
      for (let k of [-1, 1]) egg(body, gold, k * 0.26, 0.63, 0.96, 0.08);
    }
    for (let i = 0; i < 4; i++) {
      let L = group(root, (i % 2 ? 1 : -1) * (pig ? 0.29 : 0.52), 0.44, i < 2 ? 0.49 : -0.52);
      cyl(L, c, 0, -0.21, 0, 0.16, 0.44, 0.103);
      legs.push(bake(L));
    }
  } else if (
    [
      "fountain",
      "press",
      "copper",
      "tin",
      "vine",
      "forge",
      "cargo",
      "gate",
      "ladder",
      "fire",
    ].includes(key)
  ) {
    if (key === "fountain") {
      cyl(body, stone, 0, 0.22, 0, 1.53, 0.46, 1.46, 12);
      cyl(body, white, 0, 0.52, 0, 1.57, 0.16, 1.59, 12);
      cyl(body, "#40c5c1", 0, 0.615, 0, 1.39, 0.06, 1.4, 12);
      cyl(body, white, 0, 1, 0, 0.21, 1, 0.45);
      cyl(body, stone, 0, 1.51, 0, 0.82, 0.37, 0.25, 12);
      cyl(body, white, 0, 1.72, 0, 0.85, 0.1, 0.85, 12);
      cyl(body, "#51d1ce", 0, 1.8, 0, 0.76, 0.08);
      egg(body, white, 0, 1.97, 0, 0.25);
      for (let i = 0; i < 8; i++) {
        let x = Math.sin((i * pi) / 4),
          z = Math.cos((i * pi) / 4);
        beam(body, "#8de3dd", [x * 0.72, 1.8, z * 0.72], [x * 0.93, 1.55, z * 0.93], 0.046);
        beam(body, "#8de3dd", [x * 0.93, 1.55, z * 0.93], [x * 1.03, 0.59, z * 1.03], 0.046, 0.082);
        egg(body, "#cff9eb", x, 0.65, z, 0.14, 0.084, 0.15);
      }
    } else if (key === "vine") {
      for (let k of [-1, 1]) box(body, wood, k, 0.74, 0, 0.13, 1.53, 0.13);
      box(body, oak, 0, 1.18, 0, 2, 0.12, 0.13);
      for (let i = -4; i <= 4; i++) {
        egg(body, i % 2 ? "#678736" : "#8bab37", i * 0.25, 1.38, 0, 0.36, 0.34, 0.46, true);
        if (i % 2)
          for (let j = 0; j < 3; j++)
            egg(body, "#653283", i * 0.25, 1.27 - 0.14 * j, 0.31, 0.19 - 0.03 * j, 0.16, 0.15);
      }
    } else if (key === "cargo") {
      for (let i = -1; i <= 1; i++) pot(body, i * 0.57, 0, 0, 0.8, "#8d2520");
    } else if (key === "gate" || key === "ladder") {
      for (let i of [-1, 1]) box(body, stone, i * 0.88, 1.1, 0, 0.33, 2.2, 0.5);
      box(body, stone, 0, 2.18, 0, 2.21, 0.37, 0.72);
      box(body, dark, 0, 0.98, 0, 1.6, 2, 0.36);
      for (let i = -1; i <= 1; i++) box(body, iron, i * 0.43, 1.3, 0.2, 0.09, 1.47, 0.1);
      for (let i = 0; i < 4; i++) box(body, iron, 0, 0.49 * i, 0.23, 1.54, 0.08, 0.07);
    } else if (key === "press") {
      cyl(body, wood, 0, 0.48, 0, 0.86, 1, 0.7);
      cyl(body, "#562036", 0, 0.99, 0, 0.77, 0.04);
      for (let k of [-1, 1]) box(body, oak, k * 0.73, 1.1, 0, 0.16, 2.22, 0.17);
      box(body, wood, 0, 2.2, 0, 1.85, 0.17, 0.2);
      cyl(body, oak, 0, 1.9, 0, 0.14, 1.3);
      cyl(body, wood, 0, 1.28, 0, 0.64, 0.18);
      pot(body, 1.04, 0, 0.4, 0.87);
    } else if (key === "fire" || key === "forge") {
      for (let i = 0; i < 9; i++)
        egg(body, iron, Math.sin(i * 0.7) * 0.6, 0.12, Math.cos(i * 0.7) * 0.6, 0.28);
      flame(body, 0, -0.51, 0);
      if (key === "forge") {
        box(body, iron, 0, 0.93, 0.49, 0.84, 0.26, 0.49);
        box(body, iron, 0, 0.6, 0.49, 0.44, 0.5, 0.45);
      }
    } else {
      egg(body, iron, 0, 0.61, 0, 1.15, 1.03, 1.05, true);
      for (let i = 0; i < 9; i++)
        egg(
          body,
          key === "tin" ? "#cadbd8" : "#df7e46",
          Math.sin(i * 2.4) * 0.72,
          0.8 + Math.cos(i * 4) * 0.54,
          Math.cos(i * 2.4) * 0.74,
          0.32,
          0.34,
          0.28,
          true,
        );
    }
  } else {
    const armored = boss || key === "guard" || (user && gear.body === "armor"),
      helm = armored || (user && gear.head),
      robe = ["magistrate", "priest", "cultist", "charon", "inspector"].includes(key);
    const accent = user
      ? cloth[look.color ?? 0]
      : {
          magistrate: "#ae252c",
          priest: "#794499",
          inspector: "#275da7",
          charon: "#212533",
          trader: "#167573",
          tavern: "#d05821",
          farmer: "#869131",
          sailor: "#317683",
          banker: "#d29c24",
          cultist: "#532865",
        }[key] || red;
    const skin = boss
        ? "#b1be99"
        : skins[user ? (look.skin ?? 0) : ["banker", "priest", "sailor"].includes(key) ? 3 : 1],
      hair = hairs[user ? (look.hair ?? 0) : robe ? 4 : 0];
    const suit = armored
      ? bronze
      : user || (robe && key !== "cultist" && key !== "charon")
        ? white
        : accent;
    root.scale.set(boss ? 1.68 : user && look.frame ? 0.89 : 1, boss ? 1.62 : 1, boss ? 1.68 : 1);
    for (let k of [-1, 1]) {
      if (user) {
        const thigh = group(root, k * 0.147, 0.81, 0);
        beam(thigh, skin, [0, 0, 0], [0, -0.374, 0], 0.118, 0.102);
        egg(thigh, skin, 0, -0.374, 0, 0.102);
        bake(thigh);
        const shin = group(thigh, 0, -0.374, 0);
        cyl(shin, skin, 0, -0.06, 0, 0.099, 0.12, 0.094);
        cyl(shin, oak, 0, -0.221, 0, 0.106, 0.276, 0.092);
        for (let y of [-0.11, -0.296]) cyl(shin, bronze, 0, y, 0, 0.11, 0.04);
        bake(shin);
        const foot = group(shin, 0, -0.374, 0);
        egg(foot, oak, 0, -0.016, 0.055, 0.128, 0.087, 0.184);
        bake(foot);
        legs.push({ thigh, shin, foot });
        continue;
      }
      let leg = group(root, k * 0.147, 0.81, k * 0.056);
      beam(leg, skin, [0, 0, 0], [0, -0.71, 0], 0.118, 0.087);
      cyl(leg, oak, 0, -0.568, 0, 0.106, 0.252, 0.092);
      for (let i = 0; i < 2; i++) cyl(leg, bronze, 0, -0.46 - i * 0.18, 0, 0.111, 0.04);
      egg(leg, oak, 0, -0.743, 0.06, 0.128, 0.087, 0.184);
      legs.push(bake(leg));
    }
    const skirt = robe ? 0.82 : 0.34;
    cyl(body, armored ? oak : suit, 0, 1 - skirt / 2, 0, 0.214, skirt, 0.345, 12).scale.z *= 0.8;
    cyl(body, accent, 0, 1.048 - skirt, 0, 0.343, 0.063, 0.346, 12).scale.z *= 0.81;
    cyl(body, suit, 0, 1.209, 0, 0.348, 0.476, 0.22, 10).scale.z *= 0.73;
    cyl(body, oak, 0, 1.005, 0, 0.257, 0.114, 0.256).scale.z *= 0.86;
    box(body, gold, 0, 1.015, 0.219, 0.126, 0.099, 0.033);
    beam(body, accent, [0.255, 1.436, 0.145], [-0.165, 1.064, 0.193], 0.085, 0.069);
    cyl(body, accent, 0, 1.436, 0, 0.275, 0.09, 0.299).scale.z *= 0.86;
    egg(body, gold, 0.232, 1.421, 0.185, 0.067);
    cyl(body, skin, 0, 1.54, 0, 0.121, 0.26);
    egg(body, skin, 0, 1.728, 0.005, 0.236, 0.298, 0.232);
    box(body, skin, 0, 1.687, 0.22, 0.06, 0.068, 0.064);
    for (let k of [-1, 1]) {
      box(body, dark, 0.093 * k, 1.745, 0.218, 0.051, 0.031, 0.02);
      box(body, hair, 0.097 * k, 1.793, 0.202, 0.094, 0.026, 0.024).rotation.z = k * 0.13;
      egg(body, skin, 0.218 * k, 1.711, 0, 0.043, 0.071, 0.04);
    }
    if (helm) {
      cyl(body, bronze, 0, 1.89, 0, 0.203, 0.245, 0.282, 12);
      egg(body, bronze, 0, 1.963, 0, 0.24, 0.14, 0.24);
      cyl(body, gold, 0, 1.828, 0, 0.278, 0.053, 0.281);
      for (let i of [-1, 1]) box(body, bronze, i * 0.2, 1.681, 0.113, 0.085, 0.28, 0.2);
      box(body, gold, 0, 1.743, 0.247, 0.049, 0.23, 0.047);
      for (let i = -5; i <= 3; i++) {
        let a = i * 0.31;
        beam(
          body,
          red,
          [0, 1.85 + 0.2 * Math.cos(a), 0.2 * Math.sin(a)],
          [0, 1.85 + 0.51 * Math.cos(a), 0.54 * Math.sin(a)],
          0.052,
          0.092,
        );
      }
    } else {
      egg(body, hair, 0, 1.917, -0.038, 0.262, 0.182, 0.272);
      for (let i = -4; i <= 4; i++)
        egg(
          body,
          hair,
          Math.sin(i * 1.1) * 0.184,
          1.94 + Math.cos(i * 3) * 0.043,
          Math.cos(i * 1.1) * 0.177,
          0.103,
          0.111,
          0.105,
        );
      for (let k of [-1, 1]) egg(body, hair, k * 0.177, 1.806, -0.054, 0.089, 0.134, 0.164);
      if ((user && look.style === 1) || key === "inspector" || key === "tavern")
        egg(body, hair, 0, 1.947, -0.248, 0.168, 0.2, 0.173);
      if ((user && look.style === 2) || key === "priest")
        egg(body, hair, 0, 1.563, 0.108, 0.219, 0.165, 0.143);
      if (key === "magistrate" || key === "priest") cyl(body, gold, 0, 1.861, 0, 0.256, 0.054);
    }
    for (let k of [-1, 1]) {
      let arm = group(root, k * 0.347, 1.396, 0);
      egg(arm, suit, 0, -0.072, 0, 0.141, 0.17, 0.153);
      beam(arm, skin, [0, -0.106, 0], [k * 0.064, -0.39, 0.045], 0.103, 0.08);
      beam(arm, skin, [k * 0.064, -0.39, 0.045], [k * 0.071, -0.585, 0.223], 0.09, 0.069);
      beam(arm, oak, [k * 0.064, -0.42, 0.07], [k * 0.065, -0.538, 0.183], 0.096, 0.087);
      egg(arm, skin, k * 0.07, -0.61, 0.24, 0.096, 0.107, 0.096);
      const tool = user
        ? gear.hand
        : armored
          ? "blade"
          : key === "cultist" || key === "priest"
            ? "wand"
            : key === "bandit"
              ? "bow"
              : null;
      if (k === -1 && tool) {
        if (tool === "bow") {
          for (let s of [-1, 1])
            beam(arm, wood, [-0.08, -0.61, 0.31], [-0.08, -0.61 + s * 0.72, 0.084], 0.065, 0.022);
          beam(arm, white, [-0.08, -1.33, 0.08], [-0.08, 0.11, 0.08], 0.012);
        } else if (tool === "wand" || tool === "pike") {
          cyl(arm, wood, -0.073, -0.324, 0.25, 0.042, 2.2);
          egg(
            arm,
            tool === "wand" ? "#5ddcff" : white,
            -0.073,
            0.84,
            0.25,
            0.119,
            0.243,
            0.113,
            true,
          );
        } else {
          beam(arm, oak, [-0.053, -0.66, 0.039], [-0.08, -0.56, 0.47], 0.049);
          box(arm, gold, -0.08, -0.56, 0.43, 0.32, 0.066, 0.065);
          beam(
            arm,
            tool === "knife" ? "#e5a956" : "#e4eded",
            [-0.08, -0.56, 0.47],
            [-0.247, -0.33, tool === "knife" ? 1.08 : 1.42],
            0.111,
            0.012,
            4,
          );
        }
      }
      if (k === 1 && ((armored && !user) || (user && gear.off === "shield"))) {
        for (let [r, z, c] of [
          [0.435, 0.4, gold],
          [0.39, 0.46, bronze],
          [0.323, 0.49, accent],
          [0.237, 0.52, bronze],
          [0.11, 0.57, gold],
        ])
          cyl(arm, c, 0.078, -0.55, z, r, 0.06, r, 16).rotation.x = pi / 2;
      }
      arms.push(bake(arm));
    }
  }
  bake(body);
  return { root, body, arms, legs };
}
