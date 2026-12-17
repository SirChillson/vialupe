import * as T from "three";
import {
  group,
  box,
  rod,
  egg,
  faces,
  dice,
  batch,
  cos,
  sin,
  tau,
  cylinder,
} from "./shapes.mjs";
import { terrainY, river, streamEdge, inTown } from "./town.mjs";
import { verge, reserved } from "./landscape.mjs";

// Ground cover is decorative. Sample clusters around stones and shade,
// then instance by region so invisible parts of the valley stay cheap.
export function groundCover(scene, shade) {
  const random = dice(82);
  function lowBush(g, flowers) {
    const leaves = [],
      light = [],
      blooms = [];
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4,
        r = 0.15 + random() * 0.51;
      const x = r * sin(a),
        z = r * cos(a),
        y = 0.75 - 0.72 * r + random() * 0.14;
      egg(
        g,
        i % 2 ? "#637536" : "#7a893c",
        x,
        y - 0.123,
        z,
        0.39,
        0.247,
        0.364,
      ).rotation.y = a;
      for (let j = 0; j < 10; j++) {
        const b = j * 2.4 + a,
          k = 0.38 * random(),
          u = x + k * cos(b),
          v = z + k * sin(b),
          h = y + 0.074 - k * 0.46;
        const bed = j % 3 ? leaves : light,
          dx = 0.12 * sin(b),
          dz = 0.12 * cos(b);
        bed.push(
          [u, h - 0.08, v],
          [u + dx, h + 0.129, v + dz],
          [u - dz, h + 0.08, v + dx],
        );
        if (flowers && j === 0) {
          for (let m = 0; m < 3; m++) {
            const t = (m * tau) / 3;
            blooms.push(
              [u, h + 0.079, v],
              [u + 0.142 * sin(t), h + 0.176, v + 0.142 * cos(t)],
              [u + 0.11 * sin(t + 1.51), h + 0.163, v + 0.11 * cos(t + 1.51)],
            );
          }
        }
      }
    }
    faces(g, "#929e46", leaves);
    faces(g, "#b4bb5f", light);
    if (flowers) faces(g, "#ffd79c", blooms);
  }
  const shapes = Array.from({ length: 4 }, (_, i) => {
    const g = group(null);
    if (i < 2) lowBush(g, i === 1);
    else if (i === 2) {
      for (let j = 0; j < 12; j++) {
        const a = j * 2.4,
          r = 0.12 + random() * 0.51;
        egg(
          g,
          j % 3 ? "#aa8e6d" : "#d2b590",
          sin(a) * r,
          0.024,
          cos(a) * r,
          0.068 + random() * 0.14,
          0.05 + random() * 0.11,
          0.117,
        ).rotation.y = a;
      }
    } else {
      for (let j = 0; j < 19; j++) {
        const a = j * 2.4,
          r = 0.1 + random() * 0.38,
          x = r * cos(a),
          z = r * sin(a),
          y = 0.59 + random() * 0.48;
        faces(g, j % 2 ? "#839338" : "#b1ae47", [
          [x - 0.049, -0.08, z],
          [x + 0.062, -0.08, z],
          [x * 1.52, y, z * 1.37],
        ]);
        if (j % 4 === 0) {
          rod(g, "#8d8342", [x, 0, z], [x, y, z], 0.021, 0.013, 4);
          egg(g, "#8b522b", x, y, z, 0.048, 0.123, 0.048);
        }
      }
    }
    return batch(g).children[0];
  });
  const cells = new Map();
  const put = (i, x, z, scale) => {
    const key = i + 4 * (Math.floor(x / 23) + 16 * Math.floor(z / 23));
    if (!cells.has(key)) cells.set(key, { i, items: [] });
    const m = new T.Matrix4()
      .makeRotationY(tau * random())
      .scale(new T.Vector3(scale, scale, scale));
    cells.get(key).items.push(m.setPosition(x, terrainY(x, z), z));
  };
  for (let j = 0; j < 2500; j++) {
    const x = -4 + 112 * random(),
      z = random() * 132 - 66;
    if (inTown(x, z) || streamEdge(x, z) < 4 || verge(x, z) < -0.32) continue;
    put(2, x, z, 0.39 + random() * 0.64);
  }
  for (const [x, z, w] of [...shade]) {
    if (w > 2.3 || random() > 0.67) continue;
    for (let j = 0; j < 3; j++) {
      const a = random() * tau,
        r = 0.67 + random() * 1.04,
        u = x + r * sin(a),
        v = z + r * cos(a);
      if (
        verge(u, v) < 0.68 ||
        reserved(u, v, 0.69) ||
        streamEdge(u, v) < 3.4 ||
        inTown(u, v)
      )
        continue;
      const size = 0.39 + random() * 0.62;
      put(j % 2, u, v, size);
      shade.push([u, v, size, size]);
    }
  }
  for (let j = 0; j < 300; j++) {
    const z = random() * 132 - 66,
      k = random() < 0.5 ? -1 : 1;
    if (river.crossings.some((v) => Math.abs(z - v) < 2.84)) continue;
    const x =
      75 +
      0.45 * sin(z * 0.36) +
      0.32 * cos(z * 0.68) +
      k * (3.15 + random() * 0.85);
    put(3, x, z, 0.53 + random() * 0.74);
  }
  for (const { i, items } of cells.values()) {
    const shape = shapes[i],
      m = new T.InstancedMesh(shape.geometry, shape.material, items.length);
    items.forEach((transform, j) => m.setMatrixAt(j, transform));
    m.receiveShadow = true;
    m.castShadow = i !== 2;
    scene.add(m);
  }
}

export function details(patch, blocks, { pot, crate }) {
  const random = dice(779);
  // Surviving courses of the sanctuary pavement, broken toward the stream.
  patch(94, -40, (g) => {
    const y = terrainY(94, -40);
    for (let i = -5; i <= 5; i++)
      for (let j = -5; j <= 5; j++) {
        const u = 94 + i * 0.832,
          v = -40 + j * 0.832;
        if (Math.hypot(i, j) > 5.7 || random() < 0.17) continue;
        const tile = box(
          g,
          i % 4 && j % 4 ? "#c6ae88" : "#b79070",
          u - 94,
          terrainY(u, v) - y - 0.061,
          v + 40,
          0.79,
          0.156,
          0.789,
        );
        tile.rotation.z = terrainY(u + 0.5, v) - terrainY(u - 0.5, v);
        tile.rotation.x = terrainY(u, v - 0.5) - terrainY(u, v + 0.5);
        tile.rotation.y = random() * 0.041;
      }
  });
  for (const [x, z] of [
    [89.78, -45.2],
    [98, -36.27],
    [95, -46.48],
    [90, -36.58],
  ]) {
    patch(x, z, (g) => {
      for (let j = 0; j < 5; j++)
        box(
          g,
          j % 2 ? "#b69971" : "#dac297",
          0.65 * random(),
          random() * 0.26,
          random() * 0.61,
          0.62,
          0.28,
          0.48,
        ).rotation.set(0.12, 0.49 * j, 0.16);
    });
    blocks.push([x + 0.31, z + 0.33, 0.93]);
  }
  // Milestones: the bronze head points toward the city.
  for (const [x, z] of [
    [51, -0.8],
    [56.37, -25.24],
    [65.48, 23.92],
    [7.64, 30.8],
    [38.46, -33.03],
    [-0.29, -26.38],
    [82.35, -25.79],
    [84.32, 23.77],
  ]) {
    patch(
      x,
      z,
      (g) => {
        cylinder(g, "#b69575", 0, 0.11, 0, 0.395, 0.5, 0.325, 8);
        cylinder(g, "#ecd1a1", 0, 0.734, 0, 0.253, 0.96, 0.209, 8);
        cylinder(g, "#52746a", 0, 1.18, 0, 0.23, 0.13, 0.241, 8);
        egg(g, "#cb9242", 0, 1.32, 0, 0.173, 0.167, 0.173);
        for (let i = 0; i < 4; i++)
          box(g, "#735232", 0, 0.77 - i * 0.072, 0.209, 0.16, 0.021, 0.043);
      },
      Math.atan2(14.5 - x, -z),
    );
    blocks.push([x, z, 0.562]);
  }
  // The vineyard's split rails follow the slope. Gaps are wide enough
  // for two people to pass between the road and each field.
  for (const [x, z, n] of [
    [48.57, 7.91, 4],
    [43.16, 25.48, 3],
    [27.28, 32.27, 2],
    [40.63, 32.98, 4],
  ]) {
    const size = 1.74;
    patch(x, z, (g) => {
      const y = terrainY(x, z);
      for (let j = 0; j <= n; j++) {
        const u = j * size,
          h = terrainY(x + u, z) - y;
        box(g, "#75432b", u, h + 0.387, 0, 0.127, 1.016, 0.14).rotation.z =
          random() * 0.076;
        if (j === 0) continue;
        for (const v of [0.33, 0.69])
          rod(
            g,
            "#ad7440",
            [u - size, terrainY(x + u - size, z) - y + v, 0.037],
            [u, h + v, 0.031],
            0.059,
            0.05,
            5,
          );
      }
    });
    blocks.push([x + (n * size) / 2, z, (n * size) / 2 + 0.28, 0.338]);
  }
  for (const [x, z] of [
    [91.33, 42],
    [98, 44],
    [53.88, -44.12],
    [3.91, -53.54],
    [37.26, 49.5],
    [18.34, -29.5],
    [98, 18.88],
  ]) {
    patch(x, z, (g) => {
      crate(g, 0, 0, 0);
      pot(g, 0.63, 0, 0.46, 0.281);
      pot(g, 0.15, 0, 0.693, 0.204);
    });
    blocks.push([x + 0.26, z + 0.24, 1, 1]);
  }
}
