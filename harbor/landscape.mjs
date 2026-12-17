import * as T from "three";
import { mesh, dice, cos, sin, tau, clamp } from "./shapes.mjs";
import { grain } from "./decoration.mjs";
import {
  bridge,
  quay,
  trails,
  terrainY,
  streamEdge,
  inTown,
  grounds,
  river,
  wheat,
  rows,
} from "./town.mjs";

// Distance to the nearest cart track, shared by the planting and the road verge.
const segments = trails.flatMap((road, i) =>
  road.slice(1).map(([u, v], j) => {
    const [x, z] = road[j],
      a = u - x,
      b = v - z;
    return { x, z, a, b, len: a * a + b * b, r: i < 4 ? 1.47 : 1 };
  }),
);
export function verge(x, z) {
  let best = 20;
  for (const s of segments) {
    const u = x - s.x,
      v = z - s.z;
    if (
      Math.abs(u) > Math.abs(s.a) + best + 2 ||
      Math.abs(v) > Math.abs(s.b) + best + 2
    )
      continue;
    const t = clamp((u * s.a + v * s.b) / s.len, 0, 1);
    best = Math.min(best, Math.hypot(u - t * s.a, v - t * s.b) - s.r);
  }
  return best;
}
export const reserved = (x, z, r) =>
  Object.values(grounds).some(([u, v, w]) => Math.hypot(u - x, v - z) < w + r);
const left = -10,
  top = -80,
  width = 136,
  depth = 160;
function groundPaint(shade) {
  const canvas = document.createElement("canvas"),
    px = 16;
  canvas.width = width * px;
  canvas.height = depth * px;
  const c = canvas.getContext("2d", { willReadFrequently: true }),
    random = dice(3929);
  c.scale(px, px);
  c.translate(-left, -top);
  function wash(x, z, r, color) {
    const grad = c.createRadialGradient(x, z, 0, x, z, r);
    grad.addColorStop(0, color);
    grad.addColorStop(0.44, color + "aa");
    grad.addColorStop(1, color + "00");
    c.fillStyle = grad;
    c.fillRect(x - r, z - r, 2 * r, 2 * r);
  }
  c.fillStyle = "#afaa5d";
  c.fillRect(left, top, width, depth);
  for (let i = 0; i < 5200; i++) {
    const x = left + width * random(),
      z = top + depth * random();
    const hue =
      random() + 0.16 * cos(x * 0.31) + 0.19 * sin(z * 0.24 + x * 0.32);
    const shade =
      x < 3
        ? "#d6b175"
        : x > 87 && z > -17 && z < 25
          ? "#b9a07b"
          : z < -36 && x > 25 && x < 71
            ? "#76844c"
            : Math.abs(x - 75) < 8
              ? "#899c49"
              : hue < 0.36
                ? "#9da355"
                : hue < 0.73
                  ? "#b9af60"
                  : "#cbaf67";
    wash(x, z, 0.7 + 4 * random(), shade);
  }
  for (const [x, z, r] of Object.values(grounds))
    wash(x, z, r + 1.3, "#c5a265");
  for (const [x, z, w, h] of wheat) {
    c.fillStyle = "#bc8f48";
    c.fillRect(x - w / 2, z - h / 2, w, h);
    c.fillStyle = "#977039";
    for (let i = 0; i < w; i += 0.32)
      c.fillRect(x - w / 2 + i, z - h / 2, 0.064, h);
  }
  for (const [x, z, d] of rows) {
    c.fillStyle = "#a57b44";
    c.fillRect(x - 0.48, z - d / 2, 0.96, d);
    c.fillStyle = "#98713d";
    c.fillRect(x - 0.22, z - d / 2, 0.44, d);
  }
  // The road networks are continuous scuffed surfaces, with soft shoulders.
  c.lineCap = c.lineJoin = "round";
  for (const [extra, paint] of [
    [1.25, "#b6985f55"],
    [0.68, "#caa86abf"],
    [0.16, "#d5b278"],
    [-0.42, "#dec08b"],
  ]) {
    for (const [i, [first, ...road]] of trails.entries()) {
      c.strokeStyle = paint;
      c.lineWidth = (i < 4 ? 2.94 : 2) + extra;
      c.beginPath();
      c.moveTo(...first);
      for (const p of road) c.lineTo(...p);
      c.stroke();
    }
  }
  for (const { x, z, a, b, r, len } of segments) {
    c.save();
    c.translate(x, z);
    c.rotate(Math.atan2(b, a));
    for (let i = 0; i < Math.sqrt(len) * 29; i++) {
      const u = random() * Math.sqrt(len),
        v = (random() - 0.5) * 2 * r;
      c.fillStyle = i % 3 ? "#8a5e363b" : "#f8dfb78d";
      c.fillRect(u, v, 0.046 + random() ** 3 * 0.283, 0.045 + random() * 0.05);
    }
    c.restore();
  }
  for (let i = 0; i < 52500; i++) {
    const x = left + width * random(),
      z = top + depth * random();
    c.fillStyle = i % 3 ? "#77522c27" : "#ffedb74a";
    c.beginPath();
    c.ellipse(
      x,
      z,
      0.042 + 0.137 * random(),
      0.03 + 0.07 * random(),
      random() * tau,
      0,
      tau,
    );
    c.fill();
  }
  // Bake foot shadows and trodden earth without hundreds of blended quads.
  for (const [x, z, w, d] of shade) {
    c.save();
    c.translate(x, z);
    c.scale(w, d);
    const ao = c.createRadialGradient(0, 0, 0, 0, 0, 1.56);
    ao.addColorStop(0, "#442814c9");
    ao.addColorStop(0.5, "#52352073");
    ao.addColorStop(1, "#52352000");
    c.fillStyle = ao;
    c.fillRect(-1.56, -1.56, 3.12, 3.12);
    c.restore();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const material = new T.MeshStandardMaterial({ map, roughness: 1 });
  grain(material);
  return material;
}
function hills(scene, shade) {
  const material = groundPaint(shade),
    ground = [];
  // Bound chunk sizes for pointer rays, shadow draws and frustum culling.
  for (let x = left; x < left + width; x += 16)
    for (let z = top; z < top + depth; z += 16) {
      const points = [],
        uv = [],
        index = [];
      for (let j = 0; j <= 32; j++)
        for (let i = 0; i <= 32; i++) {
          const u = x + i * 0.5,
            v = z + j * 0.5;
          let y = terrainY(u, v);
          if (u < quay.west)
            y -= Math.min(
              2,
              (quay.west - u) *
                (v >= quay.north && v <= quay.south ? 3.2 : 1.5),
            );
          if (bridge(u, v)) y = Math.min(-0.061, y);
          points.push(u, y, v);
          uv.push((u - left) / width, 1 - (v - top) / depth);
          if (!i || !j || inTown(u - 0.25, v - 0.25)) continue;
          const k = j * 33 + i;
          index.push(k - 34, k - 1, k - 33, k - 1, k, k - 33);
        }
      if (!index.length) continue;
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
      geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      geo.setIndex(index);
      geo.computeVertexNormals();
      const m = mesh(scene, geo, material);
      m.castShadow = false;
      ground.push(m);
    }
  return ground;
}
// Draw blades by patch, with the tips free to move in the sea breeze.
function meadow(scene, clock) {
  const random = dice(107),
    patches = new Map();
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    roughness: 0.98,
  });
  mat.onBeforeCompile = (s) => {
    s.uniforms.breeze = clock;
    s.vertexShader =
      "uniform float breeze; attribute float tip;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `,
      );
  };
  const colors = [
    "#7a8935",
    "#a2aa45",
    "#b9ba54",
    "#d4be60",
    "#cc9d44",
    "#89934a",
    "#fff1c1",
    "#c74624",
    "#cf924a",
    "#869b49",
    "#738038",
    "#e8cc71",
    "#ae8241",
  ].map((c) => new T.Color(c));
  function tuft(x, z, h, hue, n, flower = false) {
    const key = Math.floor(x / 12) + 32 * Math.floor(z / 12);
    if (!patches.has(key)) patches.set(key, { p: [], c: [], t: [] });
    const { p, c, t } = patches.get(key);
    function vertex(x, y, z, color, f, bend) {
      p.push(x, y, z);
      c.push(color.r * f, color.g * f, color.b * f);
      t.push(bend);
    }
    for (let j = 0; j < n; j++) {
      const a = random() * tau,
        r = h * random() * 0.86,
        b = h * (0.53 + random() * 0.67),
        w = 0.033 + b * 0.079;
      const u = x + r * cos(a),
        v = z + r * sin(a),
        y = terrainY(u, v) - 0.021;
      const dx = w * cos(a),
        dz = w * sin(a),
        color = colors[hue];
      const tipX = u + 0.36 * b * sin(a),
        tipZ = v - 0.36 * b * cos(a);
      vertex(u - dx, y, v - dz, color, 0.44, 0);
      vertex(u + dx, y, v + dz, color, 0.55, 0);
      vertex(tipX, y + b, tipZ, color, 1.29, b);
      if (flower && j % 3 === 0) {
        const petal = colors[flower];
        for (const side of [-1, 1]) {
          vertex(tipX, y + b - 0.02, tipZ, petal, 0.7, b);
          vertex(
            tipX + side * dx * 1.13,
            y + b + 0.045,
            tipZ + side * dz * 1.13,
            petal,
            1.2,
            b,
          );
          vertex(tipX - dz, y + b + 0.042, tipZ + dx, petal, 1, b);
        }
      }
    }
  }
  for (let i = 0; i < 24700; i++) {
    const x = -4 + 117 * random(),
      z = -69 + 138 * random();
    if (
      (x < 47 && z > -22.52 && z < 20.54) ||
      streamEdge(x, z) < 3.1 ||
      verge(x, z) < -0.12 ||
      reserved(x, z, -0.57)
    )
      continue;
    const marsh = Math.abs(x - river.x) < 6;
    const green = marsh || (z < -36 && x > 29);
    const dry = sin(x * 0.63 + z * 0.14) + sin(z * 0.77 - x * 0.39);
    const size = (0.14 + 0.23 * random()) * (marsh ? 1.68 : 1);
    const kind = green ? 9 + (i % 2) : dry < 0 ? i % 3 : 2 + (i % 4);
    tuft(
      x,
      z,
      size,
      kind,
      6 + Math.floor(random() * 5),
      i % 7 === 0 ? 6 + (i % 3) : false,
    );
    if (i % 15 === 0 && verge(x, z) > 1)
      for (let j = 0; j < 6; j++) {
        const angle = tau * random(),
          d = random() * 0.86;
        tuft(
          x + d * sin(angle),
          z + d * cos(angle),
          size * 1.19,
          kind,
          7,
          i % 2 ? 6 : 7,
        );
      }
  }
  for (const [x, z, w, d] of wheat)
    for (let i = 0; i < w * d * 21; i++) {
      tuft(
        x + (random() - 0.5) * w,
        z + (random() - 0.5) * d,
        0.73 + random() * 0.29,
        i % 3 ? 11 : 12,
        5,
      );
    }
  for (const { p, c, t } of patches.values()) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    geo.setAttribute("tip", new T.Float32BufferAttribute(t, 1));
    geo.computeVertexNormals();
    const g = mesh(scene, geo, mat);
    g.castShadow = false;
  }
}
function current(scene, clock) {
  const material = new T.MeshStandardMaterial({
    color: "#2a8988",
    roughness: 0.31,
  });
  material.onBeforeCompile = (s) => {
    s.uniforms.time = clock;
    s.fragmentShader =
      "uniform float time;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
     vec2 p=vUv*vec2(10.,152.);
     float u=p.y+time*.78;
     float width=abs(p.x-5.-.45*sin((76.-p.y)*.36)-.32*cos((76.-p.y)*.68));
     float warp=sin(p.x*.8+u*1.3)+.4*sin(3.1*p.x+1.41*u)+.16*sin(5.3*p.x-4.*u);
     float glint=sin(u*16.+3.7*warp)+.67*sin(31.6*u+4.1*warp+2.8*p.x)+.68*sin(p.x*3.97+u*7.6);
     diffuseColor.rgb=mix(vec3(.009,.107,.142),vec3(.061,.421,.358),smoothstep(0.,3.,width+warp*.36));
     diffuseColor.rgb*=1.+.088*glint;
     diffuseColor.rgb+=vec3(.36,.54,.47)*(smoothstep(2.03,2.33,glint)+smoothstep(2.46,2.75,width+.058*glint));
   `,
      );
  };
  material.defines = { USE_UV: "" };
  const m = mesh(
    scene,
    new T.PlaneGeometry(10, 152),
    material,
    river.x,
    -0.53,
    0,
  );
  m.rotation.x = -Math.PI / 2;
  m.castShadow = false;
  return m;
}
export function landscape(scene, shade) {
  const clock = { value: 0 };
  const ground = hills(scene, shade);
  meadow(scene, clock);
  ground.push(current(scene, clock));
  for (const z of river.crossings) {
    const deck = mesh(
      scene,
      new T.PlaneGeometry(9.12, 3.7),
      new T.MeshBasicMaterial({ visible: false }),
      river.x,
      0,
      z,
    );
    deck.rotation.x = -Math.PI / 2;
    deck.castShadow = false;
    ground.push(deck);
  }
  return { ground, update: (t) => (clock.value = t) };
}
