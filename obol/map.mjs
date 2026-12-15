import { buildings, stalls, trees, docks, entities, zones, pillars } from "./province.mjs";
import { quest } from "./engine.mjs";
export function drawMap(canvas, s, yaw, full = false, position = s) {
  const c = canvas.getContext("2d"),
    size = canvas.width;
  const sc = size / (full ? 49 : 26),
    x = full ? 0 : position.x,
    z = full && s.zone === "port" ? 4 : full ? 0 : position.z;
  c.setTransform(1, 0, 0, 1, 0, 0);
  function rect(a, b, w, h, color, stroke) {
    c.fillStyle = color;
    c.fillRect(a - w / 2, b - h / 2, w, h);
    if (stroke) {
      c.lineWidth = 0.14;
      c.strokeStyle = stroke;
      c.strokeRect(a - w / 2, b - h / 2, w, h);
    }
  }
  function dot(a, b, r, color, stroke = "#37261d", outline = 0.14) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(a, b, r, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = stroke;
    c.lineWidth = outline;
    c.stroke();
  }
  const light = s.zone === "port";
  rect(size / 2, size / 2, size, size, light ? "#358991" : "#192e31");
  c.translate(size / 2, size / 2);
  c.scale(sc, sc);
  c.rotate(yaw);
  c.translate(-x, -z);
  if (light) {
    rect(0, 9, 42, 30, "#aaa45d", "#e2cb8a");
    rect(0, 1, 41.5, 13, "#d9ba81");
    for (let [a, k] of docks) {
      rect(a, k / 2 - 2.25, 3, -k - 4.5, "#ac7748", "#664631");
      for (let j = k; j < -5; j += 0.6) rect(a, j, 3, 0.06, "#74462f");
    }
    for (let i of [-9, -3, 3, 7, 11]) rect(i, 2, 1.5, 14, "#f3dba4");
    for (let i of [-1, 2, 6]) rect(0, i, 41, 1.25, "#f3dba4");
    rect(6, 14, 2, 18, "#dcba7d");
    rect(-2, 13, 17, 1.5, "#dcba7d");
    dot(-2, 4, 1.64, "#559daa", "#fff1c9", 0.39);
    for (let [a, b, w, h] of buildings) {
      rect(a, b, w + 0.55, h + 0.55, "#f4deac", "#855434");
      rect(a, b, w, h, "#af5338", "#814026");
      rect(a - w * 0.25, b, w * 0.5, h, "#d17a46");
    }
    for (let [a, b] of stalls) rect(a, b, 3, 1.6, "#ad6b40", "#663220");
    for (let [a, b] of trees) dot(a, b, 0.71, "#56703b", "#68723e");
  } else {
    rect(0, 0, s.zone === "cistern" ? 15 : 11, s.zone === "cistern" ? 21 : 9, "#756857", "#b0a17f");
    if (s.zone === "cistern") for (let [a, b] of pillars) dot(a, b, 0.5, "#dfcba4");
  }
  let goal = quest(s)?.target;
  for (let e of Object.values(entities)) {
    if (e.zone !== s.zone || s.mobs[e.id]?.respawn) continue;
    let focus = e.id === goal,
      enemy = e.kind === "fight";
    dot(
      e.x,
      e.z,
      focus ? 0.69 : enemy ? 0.52 : 0.4,
      focus
        ? "#ffd13b"
        : enemy
          ? "#ec4e3e"
          : ["mine", "harvest", "craft"].includes(e.kind)
            ? "#96cd71"
            : "#ffec88",
    );
    if (focus) {
      c.save();
      c.translate(e.x, e.z);
      c.rotate(-yaw);
      c.fillStyle = "#271b0a";
      c.font = "bold 1.2px sans-serif";
      c.textAlign = "center";
      c.fillText("!", 0, 0.43);
      c.restore();
    }
  }
  for (let p of s.path) dot(p.x, p.z, 0.15, "#fff", "#eea627", 0.06);
  c.translate(position.x, position.z);
  c.rotate(-yaw);
  c.beginPath();
  c.moveTo(0, -1.04);
  c.lineTo(0.8, 0.86);
  c.lineTo(0, 0.57);
  c.lineTo(-0.8, 0.86);
  c.closePath();
  c.fillStyle = "white";
  c.fill();
  c.lineWidth = 0.23;
  c.strokeStyle = "#233736";
  c.stroke();
}
