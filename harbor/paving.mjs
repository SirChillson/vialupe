import * as T from "three";
import { mesh, dice, tau, sin, cos } from "./shapes.mjs";
import { quay, roads, olives, cypresses } from "./town.mjs";

// One baked albedo atlas. Stone edges, road wear and soil are painted
// together, without stacked decals or thousands of individual tile meshes.
export function pave(scene) {
  const { west, east, north, south } = quay;
  const w = east - west,
    h = south - north,
    px = 52;
  const canvas = document.createElement("canvas");
  canvas.width = w * px;
  canvas.height = h * px;
  const c = canvas.getContext("2d", { willReadFrequently: true }),
    rnd = dice(774),
    pick = (a) => a[Math.floor(rnd() * a.length)];
  c.scale(px, px);
  c.translate(-west, -north);
  c.fillStyle = "#b79570";
  c.fillRect(west, north, w, h);
  for (let row = 0; row < 56; row++) {
    const y = north + row * 0.75;
    for (let x = west - rnd(); x < east;) {
      const width = 0.65 + Math.floor(rnd() * 5) * 0.18;
      const t = 0.038 + rnd() * 0.086,
        r = x + width - 0.01,
        b = y + 0.74;
      const stone = new Path2D();
      stone.moveTo(x + t, y + 0.009);
      stone.lineTo(r - 0.052, y + 0.006);
      stone.lineTo(r, y + t * 0.42);
      stone.lineTo(r - 0.007, b - 0.054);
      stone.lineTo(r - 0.071, b);
      stone.lineTo(x + 0.049, b - 0.002);
      stone.lineTo(x + 0.008, b - t);
      stone.lineTo(x + 0.004, y + t);
      stone.closePath();
      c.fillStyle = pick([
        "#e1c095",
        "#eccfa3",
        "#ddbe96",
        "#e7c9a3",
        "#dbbb94",
        "#debc98",
        "#ebc69a",
      ]);
      c.fill(stone);
      c.save();
      c.clip(stone);
      c.fillStyle = "#fff4d496";
      c.fillRect(x, y, width, 0.023);
      c.fillStyle = "#6f43242b";
      c.fillRect(x, b - 0.018, width, 0.04);
      c.fillStyle = "#fff9e723";
      c.fillRect(x, y, 0.033, 0.75);
      for (let j = 0; j < 9; j++) {
        c.fillStyle = j % 3 ? "#8d623414" : "#f9ebc742";
        c.fillRect(
          x + rnd() * width,
          y + rnd() * 0.75,
          rnd() * 0.087,
          0.016 + rnd() * 0.026,
        );
      }
      if (rnd() < 0.09) {
        c.beginPath();
        c.moveTo(x, y + 0.39);
        c.lineTo(x + 0.21, y + 0.3);
        c.lineTo(x + 0.24, y + 0.17);
        c.lineTo(x + 0.45, y);
        c.strokeStyle = "#86613e89";
        c.lineWidth = 0.012;
        c.stroke();
      }
      c.restore();
      x += width;
    }
  }
  const dust = (x, z, r, color) => {
    const grad = c.createRadialGradient(x, z, 0, x, z, r);
    grad.addColorStop(0, color);
    grad.addColorStop(1, color.slice(0, 7) + "00");
    c.fillStyle = grad;
    c.fillRect(x - r, z - r, 2 * r, 2 * r);
  };
  for (let i = 0; i < 370; i++)
    dust(
      west + w * rnd(),
      north + h * rnd(),
      0.55 + rnd() * 2,
      i % 3 ? "#a9794928" : "#fff0c476",
    );
  // Reuse the original pavers inside one continuous inlay. Paint the
  // whole network per course so intersecting borders never cross.
  const floor = document.createElement("canvas");
  floor.width = canvas.width;
  floor.height = canvas.height;
  floor.getContext("2d").drawImage(canvas, 0, 0);
  const pattern = c.createPattern(floor, "no-repeat");
  pattern.setTransform(c.getTransform().inverse());
  c.lineJoin = "round";
  c.lineCap = "butt";
  c.beginPath();
  for (const [first, ...rest] of roads) {
    c.moveTo(...first);
    for (const p of rest) c.lineTo(...p);
  }
  for (const [width, color] of [
    [2.19, "#a26848"],
    [2.135, "#efdaa9"],
    [2.04, "#c59266"],
    [1.98, pattern],
    [1.98, "#fff3cf4d"],
  ]) {
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }
  // The dolphin courts replace the inlay at their approaches.
  for (const [x, z, r] of [
    [14.5, 0, 3.15],
    [2.189, 1.484, 2.06],
    [14.5, -15.3, 2.89],
  ]) {
    c.beginPath();
    c.arc(x, z, r, 0, tau);
    c.fillStyle = pattern;
    c.fill();
    c.fillStyle = "#f5ddad77";
    c.fill();
    for (const [d, color] of [
      [0.33, "#a77449"],
      [0.29, "#eed4a7"],
      [0.21, "#9c4b36"],
      [0.14, "#ebd2a4"],
      [0.09, "#427074"],
    ]) {
      c.lineWidth = d;
      c.strokeStyle = color;
      c.stroke();
    }
    c.setLineDash([0.022, 0.114]);
    c.lineWidth = 0.276;
    c.strokeStyle = "#efddbea8";
    c.stroke();
    c.setLineDash([]);
  }
  for (const [x, z] of [...olives, ...cypresses]) {
    dust(x, z, 1.42, "#78422198");
    for (let i = 0; i < 38; i++) {
      const a = tau * rnd(),
        r = 0.7 + 0.52 * rnd();
      c.fillStyle = pick(["#85803994", "#b2873ca8", "#80593075"]);
      c.beginPath();
      c.ellipse(x + r * cos(a), z + r * sin(a), 0.062, 0.019, a * 2, 0, tau);
      c.fill();
    }
  }
  // Raked sand within the gymnasium, bounded by a circle of stone.
  c.beginPath();
  c.arc(41, 8.5, 4.04, 0, tau);
  c.fillStyle = "#d9aa71";
  c.fill();
  c.lineWidth = 0.19;
  c.strokeStyle = "#9b6542";
  c.stroke();
  for (let i = 0; i < 1450; i++) {
    const a = tau * rnd(),
      r = 3.9 * Math.sqrt(rnd());
    c.fillStyle = pick(["#96562d48", "#ffe6aa91", "#ac6f4e44"]);
    c.fillRect(41 + cos(a) * r, 8.5 + sin(a) * r, 0.032 + rnd() * 0.143, 0.027);
  }
  for (const r of [2.97, 1.176]) {
    c.beginPath();
    c.arc(41, 8.5, r, 0, tau);
    c.lineWidth = 0.063;
    c.strokeStyle = "#fae1a1";
    c.stroke();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const m = mesh(
    scene,
    new T.PlaneGeometry(w, h),
    new T.MeshStandardMaterial({ map, roughness: 0.99 }),
    (west + east) / 2,
    0,
    (north + south) / 2,
  );
  m.rotation.x = -Math.PI / 2;
  m.castShadow = false;
  return m;
}
