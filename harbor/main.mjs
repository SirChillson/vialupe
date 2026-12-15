import * as T from "three";
import { citizen, initial, options, palettes } from "./citizen.mjs";
import { port } from "./port.mjs";
import { level } from "./tide.mjs";
import { atSea, shortestTurn } from "./navigation.mjs";
import { group, dispose, V, clamp, pi, sin, cos } from "./shapes.mjs";
const $ = (id) => document.getElementById(id),
  canvas = $("game");
let renderer;
try {
  renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
} catch (e) {
  $("loader").textContent =
    "This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.";
  throw e;
}
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(36, 1, 0.08, 105);
scene.background = new T.Color("#cce5eb");
scene.fog = new T.Fog("#d2e2dd", 13, 50);
scene.add(new T.HemisphereLight("#e0ebff", "#e6c0b5", 1.425));
const sun = new T.DirectionalLight("#ffe5ba", 2.827);
sun.position.set(-10, 16, 6);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -17,
  right: 17,
  bottom: -17,
  top: 17,
  near: 0.1,
  far: 51,
});
const resolution = innerWidth < 720 ? 1024 : 2048;
sun.shadow.mapSize.set(resolution, resolution);
sun.shadow.normalBias = 0.023;
sun.shadow.bias = -0.00024;
scene.add(sun);
const world = port(scene),
  { boat, nav } = world;
const SAVE = "obol.port.look.v1";
let look = { ...initial };
try {
  const saved = JSON.parse(localStorage.getItem(SAVE));
  for (const [key, values] of Object.entries({ ...options, ...palettes }))
    if (Number.isInteger(saved?.[key]) && values[saved[key]])
      look[key] = saved[key];
} catch {}
const anchor = group(scene, 0, 0, 0.29);
let player = citizen(anchor, look);
anchor.rotation.y = -0.05;
let time = 0,
  path = [],
  pace = false,
  sailing = false,
  returning = false,
  editing = false,
  speed = 0,
  arrive = null,
  heading = anchor.rotation.y;
let yaw = 0.54,
  pitch = 0.642,
  zoom = 1,
  viewAngle = 0.095,
  previewMode = 0,
  inspectZoom = 1;
const center = V(0, 0.7, 0),
  ray = new T.Raycaster(),
  floor = new T.Plane(V(0, 1, 0), 0);
const mark = group(scene);
for (let i = 0; i < 4; i++) {
  const g = group(mark, 0, 0, 0, (i * pi) / 2);
  for (const k of [0, 1]) {
    const obj = new T.Mesh(
      new T.BoxGeometry(k ? 0.05 : 0.207, 0.017, k ? 0.207 : 0.05),
      new T.MeshBasicMaterial({ color: "#ffdc52" }),
    );
    obj.position.set(k ? 0.34 : 0.26, 0, k ? 0.26 : 0.34);
    g.add(obj);
  }
}
mark.visible = false;
function resize() {
  renderer.setPixelRatio(
    Math.min(
      devicePixelRatio,
      1.6,
      Math.sqrt(3200000 / (innerWidth * innerHeight)),
    ),
  );
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
resize();
addEventListener("resize", resize);
function reset() {
  if (editing) {
    inspectZoom = 1;
    viewAngle = 0.095;
    return;
  }
  yaw = 0.54;
  pitch = 0.642;
  zoom = 1;
}
$("north").onclick = reset;
$("info").onclick = () => {
  $("help").hidden = !$("help").hidden;
  $("info").setAttribute("aria-expanded", !$("help").hidden);
  $("message").hidden = true;
};
function paceToggle() {
  pace = !pace;
  $("pace").setAttribute("aria-pressed", pace);
}
$("pace").onclick = paceToggle;
let hideAt = 0;
function say(line, name) {
  const m = $("message");
  m.replaceChildren();
  if (name) {
    const b = document.createElement("b");
    b.textContent = name;
    m.appendChild(b);
  }
  m.append(line);
  m.hidden = false;
  hideAt = time + 5;
}
function cameraView(dt) {
  const small = innerWidth <= 680 && innerHeight >= innerWidth;
  const target = anchor.getWorldPosition(V());
  if (editing) {
    const rect = $("editor").getBoundingClientRect();
    const top = small
      ? $("preview").getBoundingClientRect().top
      : innerHeight - 90;
    const width = small ? innerWidth : rect.left;
    const height = Math.min(top, width * 1.41);
    const range =
      (((player.height + 0.52) * innerHeight) / (height * 0.646)) * inspectZoom;
    const focus = V(0, player.height * 0.49, 0);
    camera.position
      .copy(focus)
      .add(V(sin(0.46) * range, 0.049 * range, cos(0.46) * range));
    camera.lookAt(focus);
    camera.near = Math.max(0.08, range - 4.08);
    camera.setViewOffset(
      innerWidth,
      innerHeight,
      (innerWidth - width) / 2,
      (innerHeight - top) / 2,
      innerWidth,
      innerHeight,
    );
    target.copy(focus);
  } else {
    if (camera.view?.enabled) {
      camera.near = 0.08;
      camera.clearViewOffset();
    }
    target.y += 0.74;
    center.lerp(target, 1 - Math.exp(-14 * dt));
    const range =
      (sailing ? 16.8 : 15.28) *
      zoom *
      Math.max(1, Math.min(1.39, 1 / Math.sqrt(camera.aspect)));
    camera.position
      .copy(center)
      .add(
        V(
          sin(yaw) * cos(pitch),
          sin(pitch),
          cos(yaw) * cos(pitch),
        ).multiplyScalar(range),
      );
    camera.lookAt(center);
    $("rose").style.transform = "rotate(" + yaw + "rad)";
  }
  camera.updateMatrixWorld();
  const v = camera.position.clone().sub(target);
  const r = new T.Ray(target, v.clone().normalize());
  for (const { g, bounds } of world.occluders) {
    const hit = r.intersectBox(bounds, V());
    g.visible = !hit || hit.distanceTo(target) > v.length();
  }
}
function startPath(next, action = null) {
  path = next;
  arrive = action;
  const end = path.at(-1);
  mark.visible = !!end;
  if (end) mark.position.set(end[0], sailing ? level + 0.133 : 0.033, end[1]);
}
function walk(x, z, action) {
  const p = anchor.position;
  startPath(nav.route([p.x, p.z], [x, z]), action);
}
const berth = [-9.85, -1.5],
  pier = [-9.32, -3.075];
let boarding;
function cross(toSea) {
  const start = anchor.getWorldPosition(V());
  scene.attach(anchor);
  boarding = { toSea, start, elapsed: 0 };
  heading = toSea ? -0.31 : pi - 0.31;
  $("sail").disabled = $("edit").disabled = true;
}
function stepAcross(dt) {
  const { toSea, start } = boarding;
  boarding.elapsed += dt;
  const t = clamp(boarding.elapsed / 0.53, 0, 1);
  const end = toSea
    ? boat.localToWorld(V(0, 0.235, 0))
    : V(pier[0], 0, pier[1]);
  anchor.position.copy(start).lerp(end, t);
  anchor.position.y += sin(t * pi) * 0.43;
  anchor.rotation.y +=
    shortestTurn(anchor.rotation.y, heading) * (1 - Math.exp(-16 * dt));
  player.animate(time, dt, dt * 1.16);
  if (t >= 1) {
    boarding = null;
    $("sail").disabled = $("edit").disabled = false;
    aboard(toSea);
  }
}
function aboard(value) {
  sailing = value;
  returning = false;
  speed = 0;
  $("sail").querySelector("span").textContent = sailing
    ? "Return to dock"
    : "Board skiff";
  $("pace").hidden = $("edit").hidden = sailing;
  $("location").textContent = sailing ? "The Outer Bay" : "Portus Debitum";
  $("tips").querySelector("span").textContent = sailing
    ? "Click to sail"
    : "Click to move";
  if (sailing) {
    boat.add(anchor);
    anchor.position.set(0, 0.235, 0);
    anchor.rotation.set(0, 0, 0);
    heading = -pi / 2;
    reset();
    say("Click the water to sail. Return to dock brings you back to the pier.");
  } else {
    scene.add(anchor);
    anchor.position.set(pier[0], 0, pier[1]);
    heading = pi / 2;
    anchor.rotation.set(0, heading, 0);
    boat.rotation.y = -pi / 2;
    boat.position.x = berth[0];
    boat.position.z = berth[1];
    say("Back on the pier.");
  }
}
function board() {
  if (returning || boarding) return;
  if (sailing) {
    returning = true;
    startPath([[berth[0], -0.03], berth], () => cross(false));
    say("Heading back to the pier…");
  } else {
    walk(...pier, () => {
      if (anchor.position.distanceTo(V(pier[0], 0, pier[1])) < 0.42)
        cross(true);
      else say("Try walking closer to the pier.");
    });
    say("Walking to the skiff…");
  }
}
$("sail").onclick = board;
function chat(n) {
  const pos = n.root.position;
  // Approach a free point beside the speaker, never the center of their model.
  const p = anchor.position,
    dir = Math.atan2(p.x - pos.x, p.z - pos.z);
  let goal = [pos.x, pos.z];
  for (const offset of [0, 0.6, -0.6, 1.2, -1.2, 2, -2, pi]) {
    const near = [
      pos.x + 0.87 * sin(dir + offset),
      pos.z + 0.87 * cos(dir + offset),
    ];
    if (nav.free(...near)) {
      goal = near;
      break;
    }
  }
  if (n.walk) n.pause = time + 8;
  walk(...goal, () => {
    const p = anchor.position;
    heading = Math.atan2(pos.x - p.x, pos.z - p.z);
    if (n.walk) n.pause = time + 6;
    n.root.rotation.y = heading + pi;
    n.greet = time + 1.1;
    n.line = ((n.line ?? -1) + 1) % n.text.length;
    say(n.text[n.line], n.name);
  });
}
function pick(x, y) {
  if (boarding) return {};
  ray.setFromCamera(
    { x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 },
    camera,
  );
  if (!sailing) {
    const roots = [...world.talk.map((n) => n.root), boat, anchor];
    const hit = ray
      .intersectObjects(roots, true)
      .find((h) => !h.object.material.transparent);
    if (hit) {
      let o = hit.object;
      while (!roots.includes(o)) o = o.parent;
      if (o === anchor) return { label: "Edit character", act: edit };
      if (o === boat) return { label: "Board skiff", act: board };
      const npc = world.talk.find((n) => n.root === o);
      return { label: "Talk to " + npc.name, act: () => chat(npc) };
    }
  }
  floor.constant = sailing ? -level : 0;
  const pos = ray.ray.intersectPlane(floor, V());
  if (!pos) return {};
  if (sailing) {
    if (returning) return {};
    return {
      act: () => {
        const x = clamp(pos.x, -30, -8.17),
          z = clamp(pos.z, -0.03, 17);
        if (!atSea(pos.x, pos.z))
          say("Stay inside the bay. Select Return to dock to go ashore.");
        startPath(
          boat.position.z < -0.04
            ? [
                [berth[0], -0.03],
                [x, z],
              ]
            : [[x, z]],
        );
      },
    };
  }
  if (pos.x < -5.6 && (pos.z < -4.85 || pos.z > -2.36 || pos.x < -10))
    return { label: "Sail the bay", act: board };
  return { act: () => walk(pos.x, pos.z) };
}
const pointers = new Map();
let dragged = false,
  span = 0;
function zoomBy(f) {
  if (editing) inspectZoom = clamp(inspectZoom * f, 0.59, 1.25);
  else zoom = clamp(zoom * f, 0.381, 1.71);
}
canvas.onwheel = (e) => {
  e.preventDefault();
  zoomBy(Math.exp(clamp(e.deltaY, -200, 200) * 0.00158));
};
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  dragged = pointers.size > 1 || e.button !== 0;
  $("tag").hidden = true;
  canvas.style.cursor = "grabbing";
};
canvas.onpointermove = (e) => {
  const { clientX: x, clientY: y } = e,
    p = pointers.get(e.pointerId);
  if (!p) {
    if (editing || e.pointerType !== "mouse") return;
    const { label } = pick(x, y),
      tag = $("tag");
    tag.hidden = !label;
    canvas.style.cursor = label ? "pointer" : "default";
    if (label) {
      tag.textContent = label;
      tag.style.left =
        Math.min(x + 16, innerWidth - tag.offsetWidth - 9) + "px";
      tag.style.top = Math.max(y - 45, 0) + "px";
    }
    return;
  }
  const dx = x - p.x,
    dy = y - p.y;
  if (!dragged && Math.hypot(dx, dy) < 5) return;
  dragged = true;
  p.x = x;
  p.y = y;
  if (pointers.size > 1) {
    const [a, b] = pointers.values(),
      d = Math.hypot(a.x - b.x, a.y - b.y);
    if (span > 0 && d > 0) zoomBy(span / d);
    span = d;
    return;
  }
  if (editing) viewAngle += dx * 0.013;
  else {
    yaw -= dx * 0.007;
    pitch = clamp(pitch + dy * 0.005, 0.22, 1.332);
  }
};
canvas.onpointerleave = () => ($("tag").hidden = true);
canvas.onlostpointercapture = (e) => {
  pointers.delete(e.pointerId);
  span = 0;
};
canvas.onpointerup = (e) => {
  pointers.delete(e.pointerId);
  span = 0;
  canvas.style.cursor = "default";
  if (editing || dragged) return;
  $("help").hidden = true;
  $("info").setAttribute("aria-expanded", false);
  $("message").hidden = true;
  pick(e.clientX, e.clientY).act?.();
};
function showColors(enabled) {
  $("editor").classList.toggle("colors", enabled);
  $("colors").setAttribute("aria-pressed", enabled);
  $("body").setAttribute("aria-pressed", !enabled);
  $("fields").scrollTop = 0;
}
$("colors").onclick = () => showColors(true);
$("body").onclick = () => showColors(false);
let draft, tester;
const labels = {
  form: "Frame",
  build: "Build",
  style: "Haircut",
  beard: "Beard",
  outfit: "Outfit",
  skin: "Skin",
  hair: "Hair",
  scarf: "Trim",
  cloth: "Tunic",
};
const colorNames = {
  skin: ["Sand", "Honey", "Copper", "Sienna", "Umber", "Espresso"],
  hair: ["Black", "Chestnut", "Auburn", "Gold", "Silver", "White"],
  scarf: [
    "Madder",
    "Ochre",
    "Teal",
    "Indigo",
    "Plum",
    "Charcoal",
    "Olive",
    "Ivory",
  ],
  cloth: ["Linen", "Saffron", "Sea", "Iris", "Rust", "Moss", "Rose", "Bark"],
};
const refresh = [];
for (const [key, label] of Object.entries(labels)) {
  const values = options[key] || palettes[key],
    box = document.createElement("div"),
    row = document.createElement("div");
  box.className = options[key] ? "select" : "palette";
  row.className = "row";
  const caption = document.createElement("span");
  caption.textContent = label;
  box.append(caption, row);
  $("fields").append(box);
  function button(text, desc, fn) {
    const el = document.createElement("button");
    el.textContent = text;
    el.setAttribute("aria-label", desc);
    el.title = desc;
    el.onclick = () => {
      fn();
      updatePreview();
    };
    row.append(el);
    return el;
  }
  if (options[key]) {
    const out = document.createElement("span");
    button(
      "‹",
      "Previous " + label,
      () => (draft[key] = (draft[key] + values.length - 1) % values.length),
    );
    row.append(out);
    button(
      "›",
      "Next " + label,
      () => (draft[key] = (draft[key] + 1) % values.length),
    );
    refresh.push(() => (out.textContent = values[draft[key]]));
  } else
    values.forEach((c, i) => {
      const btn = button(
        "",
        label + " · " + colorNames[key][i],
        () => (draft[key] = i),
      );
      btn.style.setProperty("--swatch", c);
      refresh.push(() => btn.setAttribute("aria-pressed", draft[key] === i));
    });
}
function updatePreview() {
  if (tester) dispose(tester.root);
  tester = citizen(scene, draft);
  for (const fn of refresh) fn();
}
function mode(index) {
  previewMode = index;
  document
    .querySelectorAll("#preview button")
    .forEach((b, i) => b.setAttribute("aria-pressed", i === index));
}
document
  .querySelectorAll("#preview button")
  .forEach((b, i) => (b.onclick = () => mode(i)));
function edit() {
  if (sailing || editing || boarding) return;
  draft = { ...look };
  startPath([]);
  speed = 0;
  editing = true;
  anchor.visible = false;
  $("message").hidden = $("help").hidden = $("tag").hidden = true;
  $("info").setAttribute("aria-expanded", false);
  $("preview").hidden = $("editor").hidden = false;
  document.body.classList.add("edit");
  reset();
  showColors(false);
  mode(0);
  updatePreview();
}
$("edit").onclick = edit;
function close(save) {
  dispose(tester.root);
  tester = null;
  if (save) {
    look = draft;
    dispose(player.root);
    player = citizen(anchor, look);
    try {
      localStorage.setItem(SAVE, JSON.stringify(look));
    } catch {
      say("Appearance changed for this visit only.");
    }
  }
  anchor.visible = true;
  editing = false;
  $("preview").hidden = $("editor").hidden = true;
  document.body.classList.remove("edit");
}
$("cancel").onclick = () => close(false);
$("done").onclick = () => close(true);
$("dice").onclick = () => {
  for (const [k, v] of Object.entries({ ...options, ...palettes }))
    draft[k] = Math.floor(Math.random() * v.length);
  if (draft.form) draft.beard = 0;
  updatePreview();
};
addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (editing) close(false);
    else {
      $("help").hidden = true;
      $("info").setAttribute("aria-expanded", false);
    }
  }
});
function advance(dt) {
  if (boarding) {
    stepAcross(dt);
    return;
  }
  const body = sailing ? boat : anchor,
    p = body.position;
  const rate = sailing ? 4.82 : pace ? 4.34 : 2.045;
  speed +=
    (path.length ? rate - speed : -speed) *
    (1 - Math.exp(-(sailing ? 4 : 21) * dt));
  let remaining = speed * dt,
    moved = 0;
  while (path.length && remaining > 0) {
    const [x, z] = path[0],
      dx = x - p.x,
      dz = z - p.z,
      d = Math.hypot(dx, dz);
    if (d > 0.001) heading = Math.atan2(dx, dz);
    const step = Math.min(remaining, d);
    if (d > 0) {
      p.x += (dx / d) * step;
      p.z += (dz / d) * step;
    }
    remaining -= step;
    moved += step;
    if (step >= d) path.shift();
    else break;
  }
  if (sailing && p.z < -0.026) heading = -pi / 2;
  body.rotation.y +=
    shortestTurn(body.rotation.y, heading) *
    (1 - Math.exp(-(sailing ? 5 : 19) * dt));
  if (!path.length) {
    mark.visible = false;
    speed = 0;
    const fn = arrive;
    arrive = null;
    fn?.();
  }
  player.animate(time, dt, sailing ? 0 : moved, pace);
}
let previous = performance.now();
function frame(now) {
  const dt = Math.max(0, Math.min((now - previous) * 0.001, 0.1));
  previous = now;
  time += dt;
  if (editing) {
    tester.root.rotation.y = viewAngle;
    tester.animate(
      time,
      dt,
      [0, 2.045, 4.34][previewMode] * dt,
      previewMode === 2,
    );
  } else advance(dt);
  world.animate(time, dt, sailing ? speed / 4.82 : 0, sailing && !boarding);
  cameraView(dt);
  renderer.render(scene, camera);
  if (time > hideAt) $("message").hidden = true;
  requestAnimationFrame(frame);
}
frame(previous);
$("loader").hidden = true;
