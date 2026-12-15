import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { buildings, trees, docks, props, stalls, pillars } from "./province.mjs";
export const V = T.Vector3,
  pi = Math.PI;
let seed = 1;
const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
const pick = (a) => a[Math.floor(rand() * a.length)];
export const wood = "#93502a",
  oak = "#603520",
  gold = "#f6b646",
  white = "#fff0c9",
  stone = "#e9cb98",
  clay = "#c3562e",
  red = "#a62323",
  dark = "#312536",
  iron = "#64747c";
const mat = new T.MeshLambertMaterial({
  vertexColors: true,
  side: T.DoubleSide,
  flatShading: true,
});
const cube = new T.BoxGeometry(),
  ball = new T.DodecahedronGeometry(1),
  gem = new T.IcosahedronGeometry(1),
  shapes = {};
export function group(p, x = 0, y = 0, z = 0) {
  let g = new T.Group();
  if (p) p.add(g);
  g.position.set(x, y, z);
  return g;
}
function shape(g, geo, c, x, y, z, w, h, d) {
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  m.userData.tint = c;
  g.add(m);
  return m;
}
export const box = (g, c, x, y, z, w, h, d) => shape(g, cube, c, x, y, z, w, h, d);
export const egg = (g, c, x, y, z, w, h = w, d = w, rough = false) =>
  shape(g, rough ? gem : ball, c, x, y, z, w, h, d);
export function cyl(g, c, x, y, z, r, h, b = r, n = 10) {
  const key = r / b + ":" + n;
  return shape(g, (shapes[key] ??= new T.CylinderGeometry(r / b, 1, 1, n)), c, x, y, z, b, h, b);
}
export function beam(g, c, a, b, r, end = r, n = 7) {
  let A = new V(...a),
    B = new V(...b),
    m = A.clone().lerp(B, 0.5),
    obj = cyl(g, c, ...m, end, A.distanceTo(B), r, n);
  obj.quaternion.setFromUnitVectors(new V(0, 1, 0), B.sub(A).normalize());
  return obj;
}
export function face(g, c, ...pts) {
  let geo = new T.BufferGeometry();
  const positions = [];
  for (let i = 2; i < pts.length; i++) positions.push(...pts[0], ...pts[i - 1], ...pts[i]);
  geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return shape(g, geo, c, 0, 0, 0, 1, 1, 1);
}
// Bake each static group once, with one draw call and vertex shades.
export function bake(g, cast = true) {
  g.updateWorldMatrix(true, true);
  const inv = g.matrixWorld.clone().invert(),
    geos = [];
  g.traverse((child) => {
    if (!child.isMesh) return;
    const geo = child.geometry.index ? child.geometry.toNonIndexed() : child.geometry.clone();
    geo.deleteAttribute("uv");
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, child.matrixWorld));
    const color = new T.Color(child.userData.tint),
      arr = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < arr.length; i += 3) color.toArray(arr, i);
    geo.setAttribute("color", new T.BufferAttribute(arr, 3));
    geos.push(geo);
  });
  g.clear();
  const mesh = new T.Mesh(mergeGeometries(geos), mat);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  g.add(mesh);
  return g;
}
function column(g, x, y, z, h, r = 0.3) {
  box(g, stone, x, y + 0.125, z, r * 3, 0.25, r * 3);
  cyl(g, white, x, y + h * 0.5, z, r * 0.82, h - 0.45, r, 14);
  for (const [a, b] of [
    [0.3, 1.2],
    [0.42, 1.05],
    [h - 0.4, 1],
    [h - 0.27, 1.23],
  ])
    cyl(g, white, x, y + a, z, r * b, 0.13, r * b, 14);
  box(g, white, x, y + h - 0.1, z, r * 2.9, 0.2, r * 2.9);
}
function house(root, x, z, w, d, type) {
  let g = group(root, x, 0, z),
    tem = type === "temple",
    h = tem ? 4.5 : 3.55,
    paint = type === "blue" ? "#287780" : red,
    front = d / 2;
  box(g, stone, 0, h / 2, -0.3, w, h, d - 0.6);
  box(g, white, 0, h / 2, 0, w - 0.1, h - 0.35, d - 1.22);
  box(g, "#c69969", 0, 0.35, -0.3, w + 0.1, 0.7, d - 0.5);
  box(g, paint, 0, 0.73, -0.3, w + 0.1, 0.12, d - 0.48);
  for (let k of [-1, 1]) {
    for (let j = -1; j <= 1; j++) {
      box(g, oak, k * w * 0.5, 2.18, j * 0.96 - 0.22, 0.09, 0.98, 0.62);
      box(g, stone, k * (w * 0.5 + 0.06), 1.63, j * 0.96 - 0.22, 0.17, 0.14, 0.78);
      for (let i = -1; i <= 1; i++)
        box(g, paint, k * (w * 0.5 + 0.06), 2.17, j * 0.96 + i * 0.16 - 0.22, 0.05, 0.86, 0.1);
    }
    let a = k * w * 0.33;
    box(g, oak, a, 2, front - 0.59, 0.91, 1.25, 0.1);
    box(g, stone, a, 1.33, front - 0.5, 1.15, 0.15, 0.24);
    for (let i of [-1, 1]) box(g, paint, a + i * 0.52, 2, front - 0.47, 0.26, 1.25, 0.1);
    for (let j = 0; j < 4; j++)
      box(g, "#d1a97d", k * (w * 0.5 - 0.1), 0.97 + j * 0.35, front - 0.61, 0.32, 0.32, 0.2);
  }
  box(g, oak, 0, 1.22, front - 0.56, 1.52, 2.44, 0.23);
  for (let i = -3; i <= 3; i++) box(g, wood, i * 0.183, 1.13, front - 0.43, 0.17, 2.26, 0.08);
  for (let y of [0.55, 1.72]) box(g, oak, 0, y, front - 0.36, 1.34, 0.12, 0.09);
  if (tem) {
    for (let j = 0; j < 3; j++)
      box(g, white, 0, j * 0.15 + 0.075, front - 0.3, w + 0.95 - j * 0.32, 0.15, 2 - j * 0.32);
    for (let a of [-0.425, -0.155, 0.155, 0.425]) column(g, w * a, 0.45, front, h - 0.5, 0.27);
  }
  box(g, white, 0, h, 0, w + 0.5, 0.39, d + 0.44);
  box(g, paint, 0, h + 0.16, 0, w + 0.58, 0.12, d + 0.53);
  box(g, stone, 0, h + 0.32, 0, w + 0.75, 0.19, d + 0.7);
  for (let k of [-1, 1]) {
    const depth = d / 2 + 0.36;
    face(
      g,
      white,
      [-w * 0.53, h + 0.4, k * depth],
      [w * 0.53, h + 0.4, k * depth],
      [0, h + 1.63, k * depth],
    );
    if (tem) {
      face(
        g,
        stone,
        [-w * 0.4, h + 0.53, k * (depth + 0.02)],
        [w * 0.4, h + 0.53, k * (depth + 0.02)],
        [0, h + 1.4, k * (depth + 0.02)],
      );
      cyl(g, gold, 0, h + 0.9, k * (depth + 0.06), 0.34, 0.1, 0.34, 16).rotation.x = pi / 2;
    }
    let a = w / 2 + 0.48,
      H = 1.33,
      l = Math.hypot(a, H);
    let roof = group(g, (k * a) / 2, h + 0.38 + H / 2, 0);
    roof.rotation.z = -k * Math.atan(H / a);
    box(roof, clay, 0, 0, 0, l, 0.16, d + 1);
    let n = Math.ceil((d + 1) * 4);
    for (let i = 0; i < n; i++) {
      let zz = ((i + 0.5 - n * 0.5) * (d + 1)) / n;
      beam(
        roof,
        pick(["#cd5528", "#d96235", "#b84421", "#ed7640"]),
        [-l / 2, 0.086, zz],
        [l / 2, 0.086, zz],
        0.112,
      );
    }
    for (let j = 0; j < 6; j++)
      box(roof, "#b74924", (j / 6 - 0.5) * l, 0.16, 0, 0.028, 0.047, d + 1);
  }
  beam(g, clay, [0, h + 1.8, -d / 2 - 0.53], [0, h + 1.8, d / 2 + 0.53], 0.2);
  return bake(g);
}
function tree(root, x, z, cypress) {
  let g = group(root, x, 0, z),
    h = 2 + rand();
  beam(g, oak, [0, 0, 0], [0.13, h, 0], 0.25, 0.12);
  if (cypress) {
    for (let i = 0; i < 5; i++)
      egg(
        g,
        i < 2 ? "#30552e" : "#506f2d",
        0,
        1.8 + i * 0.67,
        0,
        0.76 - i * 0.105,
        1.54,
        0.84 - i * 0.116,
      );
  } else {
    for (let j = 0; j < 9; j++) {
      let a = j * 2.4,
        dx = Math.cos(a) * ((j % 2) + 0.4),
        dz = Math.sin(a) * ((j % 2) + 0.4),
        y = h + rand() * 1.1;
      beam(g, oak, [0.06, h * 0.44, 0], [dx, y, dz], 0.135, 0.07);
      egg(g, pick(["#678332", "#90a236", "#728e33", "#4d712c"]), dx, y, dz, 1.16, 0.98, 1.18, true);
      for (let i = 0; i < 5; i++)
        egg(
          g,
          pick(["#a3af38", "#688932", "#849f3b", "#b6bf4d"]),
          dx + rand() * 1.85 - 0.93,
          y + rand(),
          dz + rand() * 1.85 - 0.93,
          0.59,
          0.55,
          0.61,
          true,
        );
    }
  }
  return bake(g);
}
export function pot(g, x, y, z, s, c = clay) {
  let p = group(g, x, y, z);
  p.scale.setScalar(s);
  cyl(p, c, 0, 0.36, 0, 0.37, 0.72, 0.17);
  cyl(p, c, 0, 0.82, 0, 0.16, 0.24, 0.37);
  cyl(p, c, 0, 1, 0, 0.17, 0.24);
  cyl(p, stone, 0, 0.76, 0, 0.35, 0.06);
  cyl(p, oak, 0, 0.66, 0, 0.367, 0.055);
  cyl(p, c, 0, 1.14, 0, 0.207, 0.09);
  cyl(p, oak, 0, 1.19, 0, 0.146, 0.01);
  for (let i of [-1, 1]) {
    beam(p, c, [0.16 * i, 1.08, 0], [0.405 * i, 1, 0], 0.05);
    beam(p, c, [0.405 * i, 1, 0], [0.31 * i, 0.75, 0], 0.05);
  }
}
function cargo(g, x, z, kind) {
  if (kind === "pot") {
    pot(g, x, 0, z, 0.98);
    pot(g, x + 0.43, 0, z + 0.31, 0.68, "#e19551");
  } else if (kind === "crate") {
    box(g, wood, x, 0.465, z, 0.91, 0.93, 0.91);
    for (let k of [-1, 1]) {
      for (let y of [0.09, 0.84]) {
        box(g, "#b57a3e", x, y, z + k * 0.44, 1, 0.13, 0.1);
        box(g, "#b57a3e", x + k * 0.44, y, z, 0.1, 0.13, 1);
      }
      box(g, "#d19651", x, 0.46, z + k * 0.46, 1.08, 0.1, 0.09).rotation.z = 0.75;
      box(g, "#d19651", x + k * 0.46, 0.46, z, 0.09, 0.1, 1.08).rotation.x = 0.75;
    }
  } else {
    cyl(g, wood, x, 0.3, z, 0.48, 0.6, 0.405);
    cyl(g, "#aa6834", x, 0.87, z, 0.41, 0.54, 0.48);
    for (let y of [0.15, 0.55, 1.01]) cyl(g, "#494046", x, y, z, y === 0.55 ? 0.49 : 0.444, 0.08);
  }
}
function stall(root, x, z, color) {
  let g = group(root, x, 0, z);
  for (let k of [-1, 1]) {
    box(g, oak, k * 1.51, 1.25, 0, 0.115, 2.5, 0.115);
    box(g, oak, k * 1.51, 2.25, 0, 0.1, 0.1, 2.33).rotation.x = 0.26;
  }
  for (let j = -4; j <= 4; j++) {
    let c = j % 2 ? white : color;
    box(g, c, j * 0.4, 2.39, 0, 0.405, 0.09, 2.43).rotation.x = 0.26;
    box(g, c, j * 0.4, 1.94, 1.16, 0.408, 0.33, 0.08);
    cyl(g, c, j * 0.4, 1.8, 1.16, 0.2, 0.08, 0.2, 10).rotation.x = pi / 2;
  }
  box(g, wood, 0, 0.46, 0, 3, 0.92, 1.05);
  for (let i = -1; i <= 1; i++) {
    box(g, oak, i, 0.93, 0, 0.97, 0.17, 1);
    for (let j = 0; j < 12; j++)
      egg(
        g,
        ["#8bac37", "#d94c21", "#633563"][i + 1],
        i + ((j % 3) - 1) * 0.26,
        1.09 + rand() * 0.1,
        (Math.floor(j / 3) - 1.5) * 0.24,
        0.15,
      );
  }
  return bake(g);
}
function ship(root, x, z, s, angle, sail = true) {
  let g = group(root, x, -0.56, z);
  g.rotation.y = angle;
  g.scale.setScalar(s);
  const point = (i, k, y) => [
    i * (1.02 + y * 0.08),
    y + Math.pow(i / 4, 4) * 0.94,
    k * (1.2 - i * i * 0.068) * (0.65 + y * 0.34),
  ];
  for (let k of [-1, 1]) {
    for (let i = -4; i < 4; i++) {
      for (let j = 0; j < 6; j++) {
        let y = j * 0.24 - 0.33;
        face(
          g,
          [oak, wood, "#793e25", "#994f2b", "#582f22", "#a82b23"][j],
          point(i, k, y),
          point(i + 1, k, y),
          point(i + 1, k, y + 0.24),
          point(i, k, y + 0.24),
        );
      }
      face(
        g,
        "#bc7f42",
        point(i, -1, 0.87),
        point(i + 1, -1, 0.87),
        point(i + 1, 1, 0.87),
        point(i, 1, 0.87),
      );
      beam(g, "#eda755", point(i, k, 1.12), point(i + 1, k, 1.12), 0.076);
    }
    beam(g, wood, [k * 4.34, 1.2, 0], [k * 4.85, 2.91, 0], 0.28, 0.13);
    beam(g, wood, [k * 4.85, 2.91, 0], [k * 4.38, 3.11, 0], 0.13);
    egg(g, gold, 4.38 * k, 3.11, 0, 0.16);
    for (let j = -2; j <= 2; j++)
      beam(g, "#c07d3c", [j, 0.97, 0], [j - 0.88, -0.08, k * 2.43], 0.05, 0.088);
  }
  if (sail) {
    cyl(g, wood, 0, 3.86, 0, 0.08, 6.5, 0.14);
    beam(g, wood, [-3.5, 6.41, 0], [3.5, 6.41, 0], 0.095);
    for (let k of [-1, 1]) {
      beam(g, oak, [0, 6.74, 0], [k * 4.6, 2.5, 0], 0.026);
      beam(g, oak, [k * 3.38, 6.4, 0], [k * 2.8, 1.4, 0], 0.021);
    }
    face(g, red, [0, 7, 0], [1.64, 6.89, 0], [0, 6.54, 0]);
    let P = (i, j) => [
      i * (0.54 - j * 0.014),
      6.35 - j * 0.49 + Math.abs(i) * j * 0.009,
      Math.sin(j * 0.39) * 1.06 + 0.08,
    ];
    for (let i = -6; i < 6; i++)
      for (let j = 0; j < 8; j++)
        face(
          g,
          i === -5 || i === 4 || j === 7 ? red : i % 2 ? "#ffecc2" : "#ffdfa2",
          P(i, j),
          P(i + 1, j),
          P(i + 1, j + 1),
          P(i, j + 1),
        );
  }
  return bake(g);
}
export function flame(g, x, y, z) {
  cyl(g, oak, x, y + 0.45, z, 0.1, 0.9, 0.14);
  cyl(g, iron, x, y + 0.88, z, 0.32, 0.34, 0.13);
  egg(g, "#ff7415", x, y + 1.25, z, 0.22, 0.48, 0.22, true);
  egg(g, "#ffe735", x, y + 1.27, z + 0.08, 0.17, 0.32, 0.2, true);
}
export function landscape(root, zone) {
  seed = 912;
  const floor = group(root),
    detail = group(root),
    cover = [],
    boats = [];
  if (zone === "port") {
    box(floor, "#a6ab52", 0, -0.56, 9, 41, 1, 29);
    box(floor, "#cfae79", 0, -0.52, 1, 41, 1, 13);
    for (let j = 0; j < 18; j++) {
      let z = -5.1 + j * 0.777;
      for (let i = -15; i <= 15; i++) {
        let x = i * 1.42 + (j % 2) * 0.71;
        if (Math.abs(x) > 19.9 || (z > 6 && Math.abs(x) > 5 && rand() > 0.4)) continue;
        let c = pick(["#e6c692", "#f0d5a3", "#f3daac", "#efd4a2", "#ead0a1", "#dfbf91"]);
        box(floor, c, x, -0.06 + rand() * 0.014, z, 1.4, 0.13, 0.758);
      }
    }
    for (let x = -20; x <= 20; x++) {
      box(floor, stone, x, -0.58, -5.35, 0.994, 1.27, 0.47);
      if (!docks.some(([a]) => Math.abs(a - x) <= 1) && x % 3 === 0)
        cyl(detail, wood, x, 0.25, -5.42, 0.135, 0.83, 0.18);
    }
    for (let j = 0; j < 15; j++) {
      let z = 8 + j;
      for (let i = -1; i <= 1; i++)
        box(floor, "#cfad72", 6 + i + Math.sin(j * 0.38) * 1.35, -0.07, z, 1.4, 0.082, 1.32);
    }
    for (let j = 0; j < 200; j++) {
      let x = rand() * 39 - 19.5,
        z = rand() * 14 + 9;
      if (Math.abs(x - 6) > 2)
        egg(
          floor,
          pick(["#8d9b40", "#97a94a", "#b7ad4e", "#b0af59"]),
          x,
          -0.11,
          z,
          1.2,
          0.078,
          0.72,
          true,
        );
    }
    for (let i = 0; i < 1050; i++) {
      let x = rand() * 40 - 20,
        z = rand() * 29 - 5;
      if (z < 8) {
        if (rand() > 0.68)
          egg(floor, "#bf9967", x, 0.016, z, 0.037 + rand() * 0.075, 0.012, 0.036, true);
        continue;
      }
      if (Math.abs(x - 6 - Math.sin((z - 8) * 0.38) * 1.35) > 2) {
        if (i % 5 === 0)
          egg(floor, i % 2 ? "#ffe381" : "#fff6cd", x, 0.18, z, 0.06, 0.047, 0.06, true);
        for (let k = -1; k <= 1; k++)
          face(
            floor,
            pick(["#7b8b33", "#d7c35e", "#c4bc4b"]),
            [x - 0.064, -0.06, z],
            [x + 0.064, -0.06, z],
            [x + k * 0.18, rand() * 0.38, z + 0.08],
          );
      }
    }
    for (let [x, z] of docks) {
      for (let i = -5.78; i > z - 0.5; i -= 0.345)
        box(detail, pick(["#c08a53", "#af723d", "#d69a56"]), x, -0.05, i, 3, 0.16, 0.328);
      for (let i = -5.8; i > z - 0.6; i -= 2)
        for (let k of [-1, 1]) {
          let a = x + 1.41 * k;
          cyl(detail, wood, a, -0.33, i, 0.154, 1.92);
          for (let y of [0.29, 0.36, 0.43]) cyl(detail, stone, a, y, i, 0.17, 0.066);
        }
    }
    for (let a of [
      [-10.4, -11, 1.14, 1.15],
      [-2, -10.7, 0.76, -1.2, false],
      [6.7, -10, 0.92, 1.3],
      [-15, -21, 1.24, 0.46],
      [2, -27, 1.6, -0.2],
      [19, -18, 1, 0.7],
      [-25, -8, 0.92, 0.75],
      [-8, -38, 1.3, -0.35],
    ])
      boats.push(ship(root, ...a));
    for (let a of buildings) cover.push(house(root, ...a));
    for (let a of stalls) cover.push(stall(root, ...a));
    trees.forEach(([x, z], i) => cover.push(tree(root, x, z, [1, 2, 4, 6, 9, 15].includes(i))));
    for (let a of props) cargo(detail, ...a);
    for (let i = 0; i < 78; i++) {
      let a = rand() * 2 * pi,
        l = 36 + rand() * 22;
      egg(
        detail,
        pick(["#829780", "#9eaf8b", "#9cb09c"]),
        l * Math.sin(a),
        -1,
        l * Math.cos(a),
        rand() * 9 + 5,
        rand() * 6 + 2,
        rand() * 8 + 4,
        true,
      );
    }
    for (let i = 0; i < 85; i++) {
      let x = rand() * 42 - 21,
        z = rand() * 18 + 6;
      if (Math.abs(x) > 19.8 || z > 22.6)
        egg(detail, "#bba982", x, 0.22, z, 1.5, rand() * 1.5, 1.4, true);
    }
  } else {
    const under = zone === "cistern",
      w = under ? 8 : 6,
      d = under ? 11 : 5;
    for (let x = 1 - w; x < w; x++)
      for (let z = 1 - d; z < d; z++)
        box(
          floor,
          pick(["#66675d", "#626058", "#76756b", "#555952"]),
          x,
          -0.19,
          z,
          0.977,
          0.38,
          0.977,
        );
    for (let j = 0; j < 6; j++)
      for (let i = -w; i <= w; i++)
        box(
          detail,
          j % 2 ? "#4a514f" : "#505956",
          i * 1.7 + (j % 2) * 0.85,
          0.4 + j * 0.82,
          -d - 0.16,
          1.65,
          0.8,
          1,
        );
    for (let k of [-1, 1]) {
      for (let z = 1 - d; z < d; z += 4) {
        column(detail, k * (w + 0.3), -0.52, z, 5, 0.54);
        flame(detail, k * (w - 0.7), 0.42, z);
      }
      for (let i = -1; i <= 1; i++) flame(detail, i * 5 + k * 1.35, 1, -d + 0.6);
    }
    if (under) {
      for (let x of [-5, 0, 5]) {
        let g = group(detail, x, 0, -10.54);
        box(g, "#142329", 0, 1, 0, 2.6, 2, 0.1);
        cyl(g, "#142329", 0, 2, 0, 1.3, 0.11, 1.3, 18).rotation.x = pi / 2;
        for (let k of [-1, 1])
          for (let j = 0; j < 4; j++)
            box(g, "#978673", k * 1.56, 0.25 + j * 0.5, 0, 0.48, 0.47, 0.46);
        for (let i = 0; i < 11; i++) {
          let a = ((i + 0.5) * pi) / 11;
          box(
            g,
            i % 2 ? "#93816a" : "#aa927b",
            1.55 * Math.cos(a),
            2 + 1.55 * Math.sin(a),
            0,
            0.48,
            0.414,
            0.46,
          ).rotation.z = a;
        }
        for (let j = -3; j <= 3; j++)
          cyl(g, "#484545", j * 0.36, 1.45, 0.12, 0.062, 2.95 + Math.cos(j * 0.5) * 0.5);
        box(g, "#66584a", 0, 1.35, 0.16, 2.65, 0.13, 0.12);
      }
    }
    if (under)
      for (let [x, z] of pillars) {
        let g = group(root, x, 0, z);
        column(g, 0, 0, 0, 4.4, 0.46);
        cover.push(bake(g));
      }
    else boats.push(ship(root, -1, -7, 0.84, 0.18, false));
  }
  bake(floor, false);
  bake(detail);
  return { cover, boats };
}
