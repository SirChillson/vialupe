import * as T from "three";
import { mesh, dice, cos, sin, tau } from "../shapes.mjs";
import { sat } from "./sculpt.mjs";

// One repeat of a woven edge. UVs belong to the moving surface, so that the
// pattern cannot separate from a fold. This also keeps the mesh light.
const fabrics = new Map();
function fabric(base, accent, design) {
  const key = [base, accent, design].join("/");
  if (fabrics.has(key)) return fabrics.get(key);
  const w = 64,
    h = 384,
    rand = dice(842);
  const colors = [base, accent].map((c) =>
    new T.Color(c).getRGB({}, T.SRGBColorSpace),
  );
  const pixels = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const x = i / w,
        y = (j - 309) / 48;
      const diamond = Math.abs(x - 0.5) + Math.abs(y - 0.5);
      let color = 0;
      if (y >= 0 && y < 1) {
        if (design === "diamonds") color = diamond < 0.38 ? 1 : 0;
        else if (design === "borderedDiamonds")
          color = y < 0.14 || y > 0.86 || diamond < 0.36 ? 1 : 0;
        else
          color =
            y > 0.82 ||
            x < 0.13 ||
            (x < 0.77 && y < 0.18) ||
            (x > 0.64 && x < 0.77 && y < 0.64) ||
            (x > 0.28 && x < 0.7 && y > 0.45 && y < 0.64) ||
            (x > 0.28 && x < 0.41 && y > 0.29 && y < 0.61)
              ? 1
              : 0;
      } else if (
        design === "band" &&
        ((y < -0.22 && y > -0.43) || (y > 1.17 && y < 1.26))
      )
        color = 1;
      const { r, g, b } = colors[color],
        n =
          design === "borderedDiamonds"
            ? 255
            : 255 - rand() * 34 - ((j + i) % 2) * 14;
      pixels.set([r * n, g * n, b * n, 255], 4 * (j * w + i));
    }
  const map = new T.DataTexture(pixels, w, h);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  const material = new T.MeshStandardMaterial({
    map,
    vertexColors: true,
    roughness: 0.98,
    flatShading: design === "key" || design === "band",
    side: T.DoubleSide,
  });
  fabrics.set(key, material);
  return material;
}

function grid(parent, name, n, rows, material, repeats, point) {
  const coords = [],
    tints = [],
    uv = [],
    indices = [];
  rows.forEach((f, j) => {
    for (let i = 0; i <= n; i++) {
      const [x, y, z, k] = point(i / n, f);
      coords.push(x, y, z);
      tints.push(k, k, k);
      uv.push((i / n) * repeats, f);
      if (j && i) {
        const p = j * (n + 1) + i;
        indices.push(p - n - 2, p - 1, p, p - n - 2, p, p - n - 1);
      }
    }
  });
  const geo = new T.BufferGeometry();
  geo.setIndex(indices);
  const pos = new T.Float32BufferAttribute(coords, 3);
  pos.setUsage(T.DynamicDrawUsage);
  geo.setAttribute("position", pos);
  geo.setAttribute("color", new T.Float32BufferAttribute(tints, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  const obj = mesh(parent, geo, material);
  obj.name = name;
  const rest = pos.array.slice();
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 0.39;
  return {
    pos,
    rest,
    refresh() {
      pos.needsUpdate = true;
      if (!material.flatShading || !geo.attributes.normal)
        geo.computeVertexNormals();
    },
  };
}
const curve = (x) => x * x * (3 - 2 * x);
const round = (x) => Math.sign(x) * Math.abs(x) ** 0.79;

export function hem(pelvis, { fit, colors, clothing }) {
  const { hips, depth, waist, leg } = fit;
  const formal = clothing.top === "bordered",
    length = formal ? 0.27 : 0.216;
  const rows = [0, 0.095, 0.21, 0.33, 0.475, 0.62, 0.76, 0.88, 1];
  const { cloth, scarf } = colors;
  const design = formal ? "band" : "key";
  const layers = [];
  function make(apron) {
    const mat = apron
      ? fabric("#834326", "#c08148", "diamonds")
      : fabric(cloth, scarf, design);
    const layer = grid(
      pelvis,
      apron ? "Apron" : "Tunic hem",
      apron ? 13 : 38,
      rows,
      mat,
      apron ? 6 : 22,
      (u, f) => {
        const a = apron ? (u - 0.5) * 1.71 : u * tau;
        const e =
          0.052 * sin(9 * a + 2.31 * f) +
          0.028 * cos(6 * a - f) +
          0.024 * sin(15 * a - f * 3);
        const fold = 1 + e * (0.62 + 0.38 * f);
        const flare = curve(sat((f - 0.09) * 1.83));
        const width =
          waist * 1.035 +
          (hips * 0.53 + leg * 0.111 + 0.016 - waist * 1.035) * flare +
          0.013 * f;
        const deep = depth * (0.946 + 0.352 * f);
        const r = fold * (apron ? 1.086 : 1);
        return [
          round(sin(a)) * width * r,
          0.08 - (length + 0.08) * f + 0.009 * sin(3 * a + 1) * f,
          round(cos(a)) * deep * r,
          0.53 + 0.48 * f + e * 3.71,
        ];
      },
    );
    layers.push(layer);
  }
  make(false);
  if (clothing.top === "apron") make(true);

  // Work in pelvis space. A raised thigh pushes the front out AND lifts it;
  // the back can trail the other leg independently. Only the waistband stays
  // fixed. Blend across the centre so the cloth bridges the gap between knees.
  let lastL = NaN,
    lastR = NaN;
  return (l, r) => {
    if (Math.abs(l - lastL) + Math.abs(r - lastR) < 0.00025) return;
    lastL = l;
    lastR = r;
    for (const layer of layers) {
      const { rest, pos } = layer;
      for (let i = 0; i < rest.length; i += 3) {
        const x = rest[i],
          y = rest[i + 1],
          z = rest[i + 2];
        const sign = z < 0 ? -1 : 1;
        const a = Math.max(0, sign * l),
          b = Math.max(0, sign * r);
        const angle = Math.max(
          a * curve(sat(0.84 - x / (hips * 1.27))),
          b * curve(sat(0.84 + x / (hips * 1.27))),
        );
        const reach = sat((0.056 - y) / (0.056 + length));
        const lift = sin(angle),
          side = sat(Math.abs(z) / depth);
        const stretch = lift * reach;
        pos.array[i] = x * (1 + 0.05 * stretch);
        pos.array[i + 1] =
          y + stretch * side * (0.63 * Math.abs(z) + 0.343 * length * lift);
        pos.array[i + 2] =
          z +
          sign *
            (stretch * (0.079 + length * 0.73) +
              0.089 *
                Math.max(0, leg - 1) *
                lift *
                curve(sat((0.069 - y) / 0.057))) *
            Math.min(1, Math.abs(z) / (0.54 * depth));
      }
      layer.refresh();
    }
  };
}

// The mantle is one pleated panel. The top row is embedded across the back
// of the collar. Only the hanging portion responds to the gait and wind.
export function mantle(torso, { fit, colors }) {
  const { shoulder: w, depth: d } = fit;
  const rows = Array.from({ length: 16 }, (_, i) => i / 15);
  const fabricMap = fabric(colors.scarf, colors.cloth, "borderedDiamonds");
  const layer = grid(torso, "Mantle", 36, rows, fabricMap, 16, (u, f) => {
    const v = u * 2 - 1;
    const fold = cos(v * 14 + 0.48 * sin(f * 3 + v)) + 0.34 * sin(24 * v + f);
    const fall = 1 - Math.exp(-f * 19);
    const width = w * (0.66 + 0.18 * fall + 0.17 * f) + 0.092 * f;
    return [
      v * width,
      0.639 - f * (0.834 - 0.072 * v * v) + 0.009 * fold * f,
      -d * (1.056 + 0.234 * fall - 0.179 * v * v) -
        0.052 * f -
        0.019 * fold * fall,
      0.8 + 0.16 * fold + 0.086 * f,
    ];
  });
  return (t, m, run, cycle) => {
    const { pos, rest } = layer;
    for (let j = 0; j < rows.length; j++) {
      const f = rows[j],
        weight = f * f;
      const wind =
        0.085 +
        0.23 * m +
        0.21 * run +
        0.048 * sin(2.6 * t - 4 * f) +
        0.061 * m * cos(cycle * 2 - 4 * f);
      for (let i = 0; i <= 36; i++) {
        const k = (j * 37 + i) * 3;
        const roll = sin(t * 3 + i * 0.34 - f * 4);
        pos.array[k] =
          rest[k] +
          weight *
            (0.031 * sin(t * 1.77 - f * 4) + m * 0.056 * sin(cycle - 3 * f));
        pos.array[k + 1] =
          rest[k + 1] + weight * (wind * wind * 0.56 + 0.012 * roll);
        pos.array[k + 2] = rest[k + 2] - weight * (wind + 0.039 * roll);
      }
    }
    layer.refresh();
  };
}
