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
    scale = sailing ? 7 : 16;
    c.save();
    c.translate(half, half);
    c.rotate(yaw);
    c.drawImage(dial, -half, -half);
    c.save();
    circle(0, 0, 182, "#569e9a", "#eac17d", 4);
    c.clip();
    c.scale(scale, scale);
    c.translate(-player.x, -player.z);
    c.drawImage(coast, -16, -16, 32, 32);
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
    for (const t of world.talk)
      circle(...t.point, 4.6 / scale, "#ffdc52", "#492d1f", 2.8 / scale);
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
  layer.width = layer.height = 768;
  const c = layer.getContext("2d"),
    { circle, line } = brushes(c);
  c.scale(24, 24);
  c.translate(16, 16);
  c.lineJoin = "round";
  for (let i = -2; i < 3; i++) {
    c.strokeStyle = i % 2 ? "#ffe6bc66" : "#1f697866";
    c.lineWidth = 0.088;
    const d = i * 0.31 - 0.98;
    c.strokeRect(-5.54 + d, -11 + d, 17 - 2 * d, 24 - 2 * d);
  }
  c.fillStyle = "#edd1a1";
  c.fillRect(-5.54, -11, 17, 24);
  c.strokeStyle = "#734f3a";
  c.lineWidth = 0.15;
  c.strokeRect(-5.54, -11, 17, 24);
  for (let i = 0; i < 13; i++) {
    c.fillStyle = i % 2 ? "#bc8755" : "#ce9962";
    c.fillRect(-10 + i * 0.35, -4.72, 0.35, 2.24);
  }
  c.strokeRect(-10, -4.72, 4.55, 2.24);
  c.strokeStyle = "#faeac1";
  c.lineWidth = 0.9;
  line(
    [
      [-5.5, -3.6],
      [1, -3.6],
      [2, 1.5],
      [1, 12],
    ],
    "#fff1cb",
    1.05,
  );
  line(
    [
      [-4, 4],
      [2, 1.5],
      [8, 1.5],
    ],
    "#fff1cb",
    1,
  );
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
