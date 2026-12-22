import {
  gates,
  bounds,
  trails,
  river,
  quay,
  roads,
  wheat,
  rows,
} from "./town.mjs";
import { waters, shoal } from "./livelihood.mjs";
// Canvas coordinates run east and south, just like world X and Z.
export function chartPoint(u, v, yaw, origin, scale) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  return [
    origin[0] + (u * c + v * s) / scale,
    origin[1] + (v * c - u * s) / scale,
  ];
}

function brushes(c) {
  const circle = (x, y, r, color, edge, width = 1) => {
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fillStyle = color;
    c.fill();
    if (edge) {
      c.lineWidth = width;
      c.strokeStyle = edge;
      c.stroke();
    }
  };
  const line = (points, color, width) => {
    c.beginPath();
    for (const p of points) c.lineTo(...p);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  };
  return { line, circle };
}
export function makeChart(canvas, world) {
  const c = canvas.getContext("2d"),
    half = canvas.width / 2;
  const { circle, line } = brushes(c);
  let origin, angle, scale;
  const coast = paintCoast(world);
  const dial = document.createElement("canvas");
  dial.width = dial.height = canvas.width;
  const face = dial.getContext("2d");
  face.translate(half, half);
  brushes(face).circle(0, 0, half, "#15292b");
  for (let i = 0; i < 72; i++) {
    face.rotate(Math.PI / 36);
    face.fillStyle = i % 3 ? "#aa8653" : "#ffe0a0";
    face.fillRect(-1.5, 190, 3, i % 3 ? 6 : 11);
  }
  function draw(player, yaw, heading, route, sailing, tick) {
    origin = [player.x, player.z];
    angle = yaw;
    scale = sailing ? 6 : 8.4;
    c.save();
    c.translate(half, half);
    c.rotate(yaw);
    c.drawImage(dial, -half, -half);
    c.save();
    circle(0, 0, 182, "#569e9a", "#eac17d", 4);
    c.clip();
    c.scale(scale, scale);
    c.translate(-player.x, -player.z);
    c.drawImage(coast, -16, -80, 144, 160);
    c.save();
    c.translate(world.boat.position.x, world.boat.position.z);
    c.rotate(-world.boat.rotation.y);
    c.beginPath();
    c.ellipse(0, 0, 0.72, 1.94, 0, 0, Math.PI * 2);
    c.fillStyle = "#8a5031";
    c.fill();
    c.strokeStyle = "#ffe7a2";
    c.lineWidth = 0.16;
    c.stroke();
    c.restore();
    if (!sailing) {
      for (const [id, w] of Object.entries(waters)) {
        c.save();
        c.translate(...w.point);
        c.rotate(-yaw - 0.42);
        const paint = id === shoal(tick) ? "#ffe180" : "#f2ffef";
        c.fillStyle = paint;
        c.strokeStyle = "#16474a";
        c.lineWidth = 0.14;
        c.beginPath();
        c.moveTo(-0.56, -0.32);
        c.lineTo(-0.56, 0.32);
        c.lineTo(-0.25, 0.1);
        c.quadraticCurveTo(0.15, 0.48, 0.61, 0);
        c.quadraticCurveTo(0.15, -0.48, -0.25, -0.1);
        c.closePath();
        c.stroke();
        c.fill();
        c.restore();
      }
    }
    for (const m of world.beasts ?? [])
      if (!m.dead)
        circle(...m.point, 4.8 / scale, "#ee6d49", "#531a12", 2.3 / scale);
    for (const t of world.talk)
      circle(...t.point, 4.6 / scale, "#ffdc52", "#492d1f", 2.8 / scale);
    const chest = world.targets.get("bank");
    if (chest) {
      c.save();
      c.translate(...chest.point);
      c.rotate(-yaw);
      circle(0, 0, 1.11, "#493024", "#fff1c2", 0.18);
      circle(0, 0, 0.7, "#e7a336", "#ffd881", 0.14);
      line(
        [
          [-0.32, 0.3],
          [0, -0.42],
          [0.32, 0.3],
        ],
        "#6a3a19",
        0.2,
      );
      c.restore();
    }
    if (route.length) {
      c.setLineDash([5 / scale, 6 / scale]);
      line([origin, ...route], "#a03223", 3.6 / scale);
      c.setLineDash([]);
      circle(...route.at(-1), 7 / scale, "#ba3924", "#fff6cd", 3 / scale);
    }
    c.restore();
    c.save();
    c.translate(0, -169);
    c.rotate(-yaw);
    circle(0, 0, 21, "#8e3927", "#efd294", 2.5);
    c.fillStyle = "#fff3c0";
    c.font = "26px Cinzel";
    c.textAlign = "center";
    c.fillText("N", 0, 9);
    c.restore();
    c.rotate(-heading);
    c.beginPath();
    c.moveTo(0, 18);
    c.lineTo(-12, -11);
    c.lineTo(0, -6);
    c.lineTo(12, -11);
    c.closePath();
    c.lineWidth = 4;
    c.strokeStyle = "#162629";
    c.stroke();
    c.fillStyle = "#fffbe0";
    c.fill();
    c.restore();
  }
  function pick(e) {
    const rect = canvas.getBoundingClientRect();
    const u = ((e.clientX - rect.left) / rect.width) * canvas.width - half,
      v = ((e.clientY - rect.top) / rect.height) * canvas.height - half;
    if (Math.hypot(u, v) > 182) return null;
    return chartPoint(u, v, angle, origin, scale);
  }
  return { draw, pick };
}

// Bake fixed scenery once. Moving figures and routes remain in world units.
function paintCoast(world) {
  const layer = document.createElement("canvas");
  layer.width = 1440;
  layer.height = 1600;
  const c = layer.getContext("2d"),
    { circle, line } = brushes(c);
  c.scale(10, 10);
  c.translate(16, 80);
  c.fillStyle = "#98a361";
  c.fillRect(bounds.west, -80, 134, 160);
  c.fillStyle = "#747849";
  c.fillRect(bounds.east, -80, 18, 160);
  c.fillRect(bounds.west, -80, 116, 12);
  c.fillRect(bounds.west, 68, 116, 12);
  c.lineJoin = c.lineCap = "round";
  for (const [i, p] of trails.entries())
    line(p, "#e5c58b", i < 4 ? 2.87 : 1.98);
  for (const [x, z, w, d] of wheat) {
    c.fillStyle = "#d9a33c";
    c.fillRect(x - w / 2, z - d / 2, w, d);
  }
  for (const [x, z, d] of rows)
    line(
      [
        [x, z - d / 2],
        [x, z + d / 2],
      ],
      "#5d7638",
      1.13,
    );
  const bank = Array.from({ length: 161 }, (_, i) => [
    river.x +
      0.45 * Math.sin((i - 80) * 0.36) +
      0.32 * Math.cos((i - 80) * 0.68),
    i - 80,
  ]);
  line(bank, "#799853", 7);
  line(bank, "#4a9e9e", 5.64);
  for (const z of river.crossings) {
    line(
      [
        [70.5, z],
        [79.5, z],
      ],
      "#864728",
      4.05,
    );
    line(
      [
        [70.5, z],
        [79.5, z],
      ],
      "#dfac69",
      3.54,
    );
  }
  for (const [x, z, r, ink] of world.landmarks ?? [])
    circle(x, z, r, ink, "#65482d", 0.1);
  const { west, east, north, south } = quay,
    w = east - west,
    h = south - north;
  c.lineJoin = "round";
  for (let i = 1; i < 5; i++)
    line(
      [
        [west - i * 0.43, -80],
        [west - i * 0.43, 80],
      ],
      "#a3d9b788",
      0.093,
    );
  c.fillStyle = "#edd1a1";
  c.fillRect(west, north, w, h);
  c.strokeStyle = "#734f3a";
  c.lineWidth = 0.15;
  c.strokeRect(west, north, w, h);
  for (let i = 0; i < 13; i++) {
    c.fillStyle = i % 2 ? "#bc8755" : "#ce9962";
    c.fillRect(-10 + i * 0.35, -4.72, 0.35, 2.24);
  }
  c.strokeRect(-10, -4.72, 4.55, 2.24);
  const wall = [
    [west, north],
    [east, north],
    [east, south],
    [west, south],
  ];
  line(wall, "#936844", 0.77);
  line(wall, "#d3ac7b", 0.47);
  for (const [x, z] of gates) {
    const side = x === east;
    c.fillStyle = "#e8c790";
    c.fillRect(
      x - (side ? 0.59 : 1.97),
      z - (side ? 1.97 : 0.59),
      side ? 1.18 : 3.94,
      side ? 3.94 : 1.18,
    );
    for (const k of [-1, 1])
      circle(
        x + (side ? 0 : k * 2.14),
        z + (side ? k * 2.57 : 0),
        0.49,
        "#e9c094",
        "#a46949",
        0.19,
      );
  }
  for (const path of roads) line(path, "#fff0c4", 2.09);
  circle(41, 8.5, 4, "#d79956", "#926640", 0.26);
  for (const t of world.targets.values()) {
    const [x, z] = t.point;
    c.save();
    c.translate(x, z);
    if (t.kind === "house" || t.kind === "fruit" || t.kind === "fish") {
      const w = t.w - 0.17,
        d = t.d - 0.17;
      c.fillStyle = "#ad5436";
      c.fillRect(-w, -d, w * 2, d * 2);
      c.strokeStyle = "#753f2e";
      c.lineWidth = 0.13;
      c.strokeRect(-w, -d, w * 2, d * 2);
      c.fillStyle = "#da8450";
      c.fillRect(-w + 0.08, -d + 0.08, w * 2 - 0.16, d - 0.08);
      if (t.kind === "house")
        line(
          [
            [-w, -d],
            [0, 0],
            [w, -d],
          ],
          "#e8a062",
          0.09,
        );
      else
        for (let i = -w + 0.19; i < w; i += 0.5) {
          c.fillStyle = "#ffe7b5";
          c.fillRect(i, -d, 0.22, d * 2);
        }
    }
    if (t.kind === "temple") {
      c.fillStyle = "#cda876";
      c.fillRect(-4, -0.68, 8, 1.36);
      for (let k = 0; k < 6; k++)
        circle(k * 1.33 - 3.33, 0, 0.38, "#fff2c5", "#9c7d5a", 0.1);
    }
    if (t.kind === "cypress") circle(0, 0, 0.62, "#596d3a");
    if (t.kind === "banner") circle(0, 0, 0.25, "#235985", "#f5d295", 0.083);
    if (t.id === "arch") {
      line(
        [
          [-1.81, 0],
          [1.81, 0],
        ],
        "#cc9560",
        0.54,
      );
      for (const k of [-1, 1])
        circle(k * 1.8, 0, 0.46, "#f8e5bd", "#8d6032", 0.13);
    }
    if (t.id === "counter") {
      c.fillStyle = "#397367";
      c.fillRect(-1.58, -0.96, 3.16, 1.48);
    }
    if (t.kind === "tree") circle(0, 0, 0.93, "#889451", "#626637", 0.13);
    if (t.kind === "fountain") {
      circle(0, 0, 1.49, "#52a5a4", "#976941", 0.16);
      circle(0, 0, 1.22, "#61b6b5", "#f6e0ae", 0.16);
      circle(0, 0, 0.45, "#ffeab0");
    }
    if (t.kind === "mosaic") circle(0, 0, 1.44, "#ecd09d", "#b8794e", 0.15);
    if (t.kind === "crate") {
      c.fillStyle = "#ab784f";
      c.fillRect(-0.42, -0.42, 0.84, 0.84);
    }
    c.restore();
  }
  return layer;
}
