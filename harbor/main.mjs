import { soundClient } from "./audio/client.mjs";
import { hunt } from "./hunt.mjs";
import { floorY } from "./town.mjs";
import { chat } from "./chat.mjs";
import { waters, workPlan } from "./livelihood.mjs";
import { profile } from "./profile.mjs";
import { workshop } from "./workshop.mjs";
import { createTravel, pier } from "./travel.mjs";
import { bindPointer } from "./pointer.mjs";
import { makePicker } from "./picker.mjs";
import { makeChart } from "./chart.mjs";
import { direct } from "./director.mjs";
import { makeView } from "./view.mjs";
import * as T from "three";
import { citizen, initial, options, palettes } from "./citizen.mjs";
import { WALK, RUN } from "./characters/motion.mjs";
import { studio } from "./characters/studio.mjs";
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
  camera = new T.PerspectiveCamera(36, 1, 0.24, 69);
scene.background = new T.Color("#cce5eb");
scene.fog = new T.Fog("#d6e3db", 16, 64);
const skyLight = new T.HemisphereLight("#e0ebff", "#e6c0b5", 1.425);
scene.add(skyLight);
const sun = new T.DirectionalLight("#ffe5ba", 2.827);
// Keep a constant texel density in every neighbourhood. Snap the light
// in its own right/up basis to avoid crawling shadows during a long walk.
const daylight = V(-10, 16, 6).normalize();
const lightRight = V(0, 1, 0).cross(daylight).normalize();
const lightUp = daylight.clone().cross(lightRight);
function lightAt(position) {
  const cell = 34 / resolution;
  const target = sun.target.position.copy(position);
  for (const axis of [lightRight, lightUp]) {
    const pos = target.dot(axis);
    target.addScaledVector(axis, Math.round(pos / cell) * cell - pos);
  }
  sun.position.copy(target).addScaledVector(daylight, 31);
}
scene.add(sun.target);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -17,
  right: 17,
  bottom: -17,
  top: 17,
  near: 0.1,
  far: 69,
});
const resolution = innerWidth < 720 ? 1024 : 2048;
sun.shadow.mapSize.set(resolution, resolution);
sun.shadow.normalBias = 0.023;
sun.shadow.bias = -0.00024;
scene.add(sun);
const display = studio();
const world = port(scene),
  { boat, nav } = world;
const nightSwitch = $("night");
function setNight(active) {
  world.lights.setNight(active);
  nightSwitch.setAttribute("aria-pressed", String(active));
  nightSwitch.title = active ? "Switch to day" : "Switch to night";
}
nightSwitch.onclick = () =>
  setNight(nightSwitch.getAttribute("aria-pressed") !== "true");
const sunlight = new T.Color("#ffe6c2"),
  moonlight = new T.Color("#9bbcff");
const daySky = new T.Color("#e0ebff"),
  nightSky = new T.Color("#849ddd");
const dayGround = new T.Color("#e6c0b5"),
  nightGround = new T.Color("#70648f");
const sunHaze = new T.Color("#d6e3db"),
  nightHaze = new T.Color("#202f50");
function lightCycle() {
  const n = world.lights.night.value;
  skyLight.color.copy(daySky).lerp(nightSky, n);
  skyLight.groundColor.copy(dayGround).lerp(nightGround, n);
  skyLight.intensity = 1.404 - 0.791 * n;
  sun.color.copy(sunlight).lerp(moonlight, n);
  sun.intensity = 2.78 - 2.094 * n;
  scene.fog.color.copy(sunHaze).lerp(nightHaze, n);
  scene.background.copy(scene.fog.color);
  scene.fog.far = 64 - 16 * n;
}
const account = profile({
  getItem: (k) => localStorage.getItem(k),
  setItem: (k, v) => localStorage.setItem(k, v),
});
let look = { ...initial };
try {
  const saved = account.look;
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
let viewAngle = 0.095,
  previewMode = 0,
  comparing = false,
  frozen = false,
  poseTime = 0,
  inspectZoom = 1;
const travel = createTravel(nav, world.targets);
const sound = soundClient();
const combat = hunt(scene, world, account, travel, sound);
const view = makeView(camera, world);
const chart = makeChart($("map"), world);

const hit = makePicker(world, anchor, camera);
const mark = group(scene);
const gold = new T.MeshBasicMaterial({ color: "#fff2a0", side: T.DoubleSide });
const bronze = new T.MeshBasicMaterial({
  color: "#9b5124",
  side: T.DoubleSide,
});
function ring(inner, outer, start, length, material, y) {
  const m = new T.Mesh(
    new T.RingGeometry(inner, outer, 32, 1, start, length),
    material,
  );
  m.rotation.x = -pi / 2;
  m.position.y = y;
  mark.add(m);
}
ring(0.07, 0.107, 0, pi * 2, gold, 0.003);
for (let i = 0; i < 4; i++) {
  const a = (i * pi) / 2;
  ring(0.255, 0.34, a + 0.09, pi / 2 - 0.18, bronze, 0);
  ring(0.276, 0.321, a + 0.11, pi / 2 - 0.22, gold, 0.004);
}
mark.visible = false;
let markedAt = 0;
function destination(end) {
  mark.visible = !!end;
  markedAt = time;
  if (end)
    mark.position.set(
      end[0],
      sailing ? level + 0.133 : floorY(...end) + 0.036,
      end[1],
    );
}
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
    autoCloseup = false;
    inspectZoom = 1;
    viewAngle = -0.435;
    return;
  }
  view.reset();
}
$("north").onclick = reset;
$("pace").onclick = () => {
  pace = !pace;
  travel.send({ type: "pace", running: pace });
  $("pace").setAttribute("aria-pressed", pace);
  $("pace").title = pace ? "Walk" : "Run";
  $("pace").setAttribute("aria-label", $("pace").title);
};
const transcript = chat($("chat"), account.recent, () => story.leave());
const { say } = transcript;
function startPath(next, action = null) {
  path = next;
  arrive = action;
  destination(path.at(-1));
}
const berth = [-9.85, -1.5];
let boarding;
function cross(toSea) {
  const start = anchor.getWorldPosition(V());
  scene.attach(anchor);
  boarding = { toSea, start, elapsed: 0 };
  heading = toSea ? -0.31 : pi - 0.31;
  $("sail").disabled = $("edit").disabled = true;
  shop.refresh();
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
  $("sail").title = sailing ? "Return to dock" : "Board skiff";
  $("pace").hidden = $("edit").hidden = sailing;
  shop.refresh();
  $("sail").setAttribute("aria-label", $("sail").title);
  if (sailing) {
    boat.add(anchor);
    anchor.position.set(0, 0.235, 0);
    anchor.rotation.set(0, 0, 0);
    heading = -pi / 2;
    reset();
  } else {
    scene.add(anchor);
    anchor.position.set(pier[0], 0, pier[1]);
    heading = pi / 2;
    anchor.rotation.set(0, heading, 0);
    boat.rotation.y = -pi / 2;
    boat.position.x = berth[0];
    boat.position.z = berth[1];
    travel.send({ type: "stop" });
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
    issue({ type: "act", id: "boat", verb: "board" });
  }
}
$("sail").onclick = () => choose({ verb: "board" });
const menu = $("menu"),
  tag = $("tag"),
  dialog = $("conversation");
function dismiss() {
  menu.hidden = tag.hidden = true;
}
document.addEventListener("pointerdown", (e) => {
  if (!menu.contains(e.target)) dismiss();
});
const story = direct({
  sound,
  account,
  world,
  view,
  anchor,
  camera,
  choose,
  say,
  player: () => player,
  clock: () => time,
  release() {
    travel.send({ type: "release" });
    shop.refresh();
    transcript.bottom();
  },
  closeJournal: () => shop.collapse(),
  clear() {
    shop.close();

    dismiss();
  },
});
const leave = story.leave;
const shop = workshop({
  sound,
  fight: combat.fight,
  account,
  world,
  player: () => player,
  travel,
  choose,
  say,
  away: () => !!(sailing || boarding || returning),
  journal: story.showJournal,
  menu: optionsFor,
  tip(text, x, y) {
    if (!text || !menu.hidden) {
      tag.hidden = true;
      return;
    }
    hovered = null;
    tag.textContent = text;
    tag.hidden = false;
    place(tag, x + 12, y > 64 ? y - tag.offsetHeight - 10 : y + 18);
  },
  clear: dismiss,
});
function issue(command) {
  if (
    command.verb === "attack" &&
    combat.fight.attacking &&
    combat.fight.active.id === command.id
  )
    return;
  combat.fight.interrupt();
  const ok = travel.send(command);
  if (!ok) {
    travel.send({ type: "stop" });
    say("There’s no clear way to get close enough.");
  }
  destination(travel.view.route?.steps.at(-1)?.b);
}
function arrived(event) {
  const n = world.targets.get(event.id);
  switch (event.verb) {
    case "attack":
      if (!combat.fight.engage(event.id, travel.snapshot.point)) {
        travel.send({ type: "release" });
        say("It slipped away.");
      }
      break;
    case "board":
      cross(true);
      break;
    case "bank":
    case "trade":
    case "fish":
    case "cook":
    case "pickup":
      shop.arrive(event);
      travel.send({ type: "release" });
      break;
    case "feed":
      story.bowl();
      break;
    case "talk":
      story.speak(n);
      break;
    case "pet":
      n.pets = (n.pets ?? 0) + 1;
      say(
        n.pets % 2
          ? "He leans into your hand. The purring starts before he’s decided whether to let you hear it."
          : "You stop. A paw draws your hand back.",
        "Harbor cat",
      );
      travel.send({ type: "release" });
      break;
    case "inspect":
      if (n.id === "arch" && story.atArch()) break;
      if (n.id === "counter" && story.atCounter()) break;
      n.line = ((n.line ?? -1) + 1) % n.lines.length;
      say(n.lines[n.line], n.name);
      travel.send({ type: "release" });
      break;
    case "miss":
      say("They’ve moved on. Try again.");
  }
}
function sail(point) {
  if (returning) return;
  if (!atSea(...point))
    say("Stay inside the bay. Select Return to dock to go ashore.");
  const end = [clamp(point[0], -30, -8.17), clamp(point[1], -0.03, 17)];
  startPath(boat.position.z < -0.04 ? [[berth[0], -0.03], end] : [end]);
}
function choose(entry) {
  dismiss();
  if (editing && entry?.verb === "build") {
    draft.build = entry.id;
    previewMotion = previews[entry.id].motion;
    for (const fn of refresh) fn();
    return;
  }
  if (!entry || editing || boarding || returning || story.locked) return;
  const { verb, id, point } = entry;
  if (sailing && !["sail", "board", "examine"].includes(verb)) return;
  if (verb !== "examine") shop.stop();
  shop.close();

  leave();
  switch (verb) {
    case "walk":
      issue({ type: "walk", point });
      break;
    case "examine": {
      const n = world.targets.get(id);
      let info = n.examine;
      if (Object.hasOwn(waters, id)) {
        const { error, chance } = workPlan(account.life, "catch", id);
        info += " " + (error || chance + "% chance per cast.");
      }
      say(info, n.name);
      break;
    }
    case "board":
      board();
      break;
    case "sail":
      sail(point);
      break;
    case "stopWork":
      break;
    case "edit":
      edit();
      break;
    default:
      issue({ type: "act", id, verb });
  }
}
function describe(element, entry) {
  element.textContent = entry.label;
  if (entry.name) {
    const b = document.createElement("b");
    b.textContent = entry.name;
    element.append(" ", b);
  }
}
function place(el, x, y) {
  el.style.left = clamp(x, 5, innerWidth - el.offsetWidth - 5) + "px";
  el.style.top = clamp(y, 5, innerHeight - el.offsetHeight - 5) + "px";
}
function optionsFor(list, x, y, heading) {
  if (!list.length) return;
  tag.hidden = true;
  const title = document.createElement("small");
  title.textContent = heading || "Choose action";
  menu.classList.toggle("itemActions", !!heading);
  menu.replaceChildren(title);
  for (const entry of [...list, { label: "Cancel" }]) {
    const b = document.createElement("button");
    describe(b, entry);
    b.onclick = () => {
      dismiss();
      if (entry.run) entry.run();
      else if (entry.verb) choose(entry);
    };
    menu.append(b);
  }
  menu.hidden = false;
  place(menu, x - 24, y - 17);
}
let hovered;
const refreshHover = bindPointer(canvas, {
  pick: (x, y, touch) => {
    if (editing && comparing) {
      const id = display.pickBuild(x);
      return id === undefined
        ? []
        : [{ id, label: "Select", name: options.build[id], verb: "build" }];
    }
    if (editing || boarding || returning || story.locked) return [];
    const choices = hit(x, y, touch, sailing);
    if (shop.working && choices[0]?.verb === "edit")
      choices.unshift({ verb: "stopWork", label: shop.working });
    return choices;
  },
  hover(list, x, y) {
    const entry = list?.[0];
    const show =
      entry && menu.hidden && entry.verb !== "walk" && entry.verb !== "sail";
    tag.hidden = !show;
    canvas.style.cursor = show ? "pointer" : "";
    if (show) {
      const key = entry.label + entry.name;
      if (hovered !== key) {
        describe(tag, entry);
        hovered = key;
      }
      place(tag, x + 16, y - 45);
    }
  },
  dismiss,
  choose,
  options: optionsFor,
  drag(dx, dy) {
    if (editing) viewAngle += dx * 0.013;
    else view.drag(dx, dy);
  },
  zoom(f) {
    if (editing) {
      if (comparing && f < 1) compare(false);
      autoCloseup = false;
      inspectZoom = clamp(inspectZoom * f, 0.321, 1.18);
    } else view.zoomBy(f);
  },
});
$("map").onclick = (e) => {
  const point = chart.pick(e);
  if (!point) {
    reset();
    return;
  }
  if (sailing && !atSea(...point) && !returning) {
    say("Choose a spot in the bay, or return to dock.");
    return;
  }
  if (!sailing) {
    for (const [id, w] of Object.entries(waters)) {
      if (Math.hypot(point[0] - w.point[0], point[1] - w.point[1]) < 0.87) {
        choose({ verb: "fish", id });
        return;
      }
    }
  }
  if (!sailing && point[0] < -5.6 && Math.abs(point[1] + 3.6) > 1.15) {
    if (Math.hypot(point[0] - berth[0], point[1] - berth[1]) < 1.65)
      choose({ verb: "board" });
    else say("The skiff is tied up beside the pier.");
    return;
  }
  choose({ verb: sailing ? "sail" : "walk", point });
};
function showColors(enabled) {
  $("editor").classList.toggle("colors", enabled);
  $("colors").setAttribute("aria-pressed", enabled);
  $("body").setAttribute("aria-pressed", !enabled);
  $("fields").scrollTop = 0;
}
$("colors").onclick = () => showColors(true);
$("body").onclick = () => showColors(false);
let autoCloseup = false;
let draft,
  previews = [],
  previewMotion;
const labels = {
  form: "Frame",
  build: "Build",
  face: "Face",
  expression: "Expression",
  style: "Haircut",
  beard: "Beard",
  outfit: "Outfit",
  shoes: "Footwear",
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
      if (key === "expression" && !comparing) {
        if (!autoCloseup) {
          inspectZoom = 0.36;
          viewAngle = -0.16;
          autoCloseup = true;
        }
      } else if (["outfit", "build", "shoes", "form"].includes(key)) {
        endCloseup();
      }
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
    if (key === "expression") out.setAttribute("aria-live", "polite");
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
function endCloseup() {
  if (autoCloseup) inspectZoom = 1;
  autoCloseup = false;
}
function updatePreview() {
  for (const ch of previews) dispose(ch.root);
  previews = comparing
    ? options.build.map((_, build) => {
        const motion =
          build === draft.build ? previewMotion : { ...previewMotion };
        const ch = citizen(display.scene, { ...draft, build }, { motion });
        ch.root.position.x = (build - 1) * display.spacing;
        return ch;
      })
    : [citizen(display.scene, draft, { motion: previewMotion })];
  for (const fn of refresh) fn();
}
const motionButtons = document.querySelectorAll("#preview [data-motion]");
function freeze(value) {
  frozen = value;
  $("freeze").textContent = frozen ? "Resume" : "Pause";
  $("freeze").title = frozen ? "Resume animation" : "Pause the pose";
  $("freeze").setAttribute("aria-pressed", frozen);
}
function mode(index) {
  endCloseup();
  previewMode = index;
  freeze(false);
  motionButtons.forEach((b, i) => b.setAttribute("aria-pressed", i === index));
}
function compare(enabled) {
  endCloseup();
  comparing = enabled;
  inspectZoom = 1;
  $("compare").setAttribute("aria-pressed", enabled);
  $("preview").firstElementChild.textContent = enabled
    ? "Select a build · Drag to rotate"
    : "Drag to rotate · Zoom to inspect";
  updatePreview();
}
motionButtons.forEach((b, i) => (b.onclick = () => mode(i)));
$("compare").onclick = () => compare(!comparing);
$("freeze").onclick = () => freeze(!frozen);

function edit(reference = false) {
  if (combat.fight.active) {
    say("Get clear of the fight first.");
    return;
  }
  if (sailing || editing || boarding) return;
  shop.stop();
  shop.close();
  draft = reference ? { ...initial } : { ...look };
  poseTime = 0;
  previewMotion = {};
  leave();
  issue({ type: "stop" });
  speed = 0;
  editing = true;
  anchor.visible = false;
  $("tag").hidden = true;
  $("preview").hidden = $("editor").hidden = false;
  document.body.classList.add("edit");
  reset();
  showColors(false);
  mode(0);
  compare(reference || location.hash === "#builds");
}
$("edit").onclick = () => edit();
function close(save) {
  for (const ch of previews) dispose(ch.root);
  previews = [];
  if (save) {
    look = draft;
    dispose(player.root);
    player = citizen(anchor, look);
    account.look = look;
    if (!account.save()) {
      say("Appearance changed for this visit only.");
    }
  }
  if (location.hash === "#builds" || location.hash === "#study")
    history.replaceState(null, "", location.pathname + location.search);
  anchor.visible = true;
  editing = false;
  shop.refresh();
  $("preview").hidden = $("editor").hidden = true;
  document.body.classList.remove("edit");
}
$("cancel").onclick = () => close(false);
$("done").onclick = () => close(true);
$("dice").onclick = () => {
  endCloseup();
  for (const [k, v] of Object.entries({ ...options, ...palettes }))
    draft[k] = Math.floor(Math.random() * v.length);
  if (draft.form) draft.beard = 0;
  updatePreview();
};
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("tablet").open) {
    if (editing) close(false);
    else if (!menu.hidden) dismiss();
    else if (story.locked || !dialog.hidden) leave();
    else if (shop.close() || shop.stop() || shop.collapse()) return;
    else if (!sailing && !boarding) {
      shop.stop();
      issue({ type: "stop" });
    }
  }
});
function advance(dt, ms) {
  if (boarding) {
    stepAcross(dt);
    return;
  }
  if (!sailing) {
    const before = travel.view.metres;
    const events = travel.advance(ms);
    const s = travel.view;
    anchor.position.set(s.point[0], floorY(...s.point), s.point[1]);
    anchor.rotation.y +=
      shortestTurn(anchor.rotation.y, s.heading) * (1 - Math.exp(-17 * dt));
    player.animate(time, dt, s.metres - before, s.running);
    if (!s.route) mark.visible = false;
    for (const event of events) arrived(event);
    return;
  }
  const body = boat,
    p = boat.position,
    rate = 4.82;
  speed += (path.length ? rate - speed : -speed) * (1 - Math.exp(-4 * dt));
  let remaining = speed * dt;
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

    if (step >= d) path.shift();
    else break;
  }
  if (sailing && p.z < -0.026) heading = -pi / 2;
  body.rotation.y +=
    shortestTurn(body.rotation.y, heading) * (1 - Math.exp(-5 * dt));
  if (!path.length) {
    mark.visible = false;
    speed = 0;
    const fn = arrive;
    arrive = null;
    fn?.();
  }
  player.animate(time, dt, 0);
}
let lastChart = -1,
  lastYaw,
  lastHeading;
function overlays(player) {
  const s = travel.view;
  const route = sailing
    ? path
    : (s.route?.steps
        .filter((l) => l.from + l.d > s.metres - s.route.base)
        .map((l) => l.b) ?? []);
  if (
    s.route ||
    path.length ||
    time - lastChart > 0.09 ||
    lastYaw !== view.yaw ||
    lastHeading !== anchor.rotation.y
  ) {
    lastChart = time;
    lastYaw = view.yaw;
    lastHeading = anchor.rotation.y;
    chart.draw(
      player,
      view.yaw,
      sailing ? boat.rotation.y : anchor.rotation.y,
      route,
      sailing,
      account.life.tick,
    );
  }
  if (mark.visible) {
    const scale =
      1 + 0.45 * Math.exp(-10 * (time - markedAt)) + 0.045 * sin(time * 6);
    mark.scale.setScalar(scale);
    mark.rotation.y = time * 0.56;
  }
  const target = world.targets.get(s.focus);
  const marker = $("marker");
  marker.hidden = true;
  if (
    target?.height &&
    target.kind !== "beast" &&
    !sailing &&
    dialog.hidden &&
    !story.locked
  ) {
    const pos = target.root.position.clone();
    pos.y += target.height + 0.18;
    pos.project(camera);
    if (pos.z < 1) {
      marker.hidden = false;
      marker.style.left = (pos.x + 1) * 50 + "%";
      marker.style.top =
        "calc(" + (1 - pos.y) * 50 + "% + " + 2 * sin(time * 4) + "px)";
    }
  }
}
let previous = performance.now();
document.addEventListener("visibilitychange", () => {
  previous = performance.now();
});
function frame(now) {
  const ms = Math.max(0, Math.min(now - previous, 500)),
    dt = ms * 0.001;
  previous = now;
  time += dt;
  if (editing) {
    const poseStep = frozen ? 0 : dt;
    poseTime += poseStep;
    for (const ch of previews) {
      ch.root.rotation.y = viewAngle;
      ch.animate(
        poseTime,
        poseStep,
        [0, WALK, RUN][previewMode] * poseStep,
        previewMode === 2,
      );
    }
    display.render(
      renderer,
      Math.max(...previews.map((ch) => ch.height)),
      inspectZoom,
      dt,
      comparing ? draft.build : undefined,
    );
  } else {
    advance(dt, ms);
    const position = anchor.getWorldPosition(V());
    lightAt(position);
    world.animate(
      time,
      dt,
      sailing ? speed / 4.82 : 0,
      sailing && !boarding,
      travel.view.focus,
      position,
    );
    shop.update(time);
    combat.update(
      time,
      dt,
      player,
      shop,
      say,
      !!(shop.working || sailing || boarding || story.locked),
    );
    const shot = story.update(time, dt, sailing || boarding || returning);
    world.lights.update(
      time,
      dt,
      position,
      player,
      !shop.fishing && account.life.equipment.offhand?.id === "torch",
    );
    lightCycle();
    view.update(dt, position, sailing, shot);
    sound.update(position, camera, world.lights);
    story.project();
    combat.project(time, camera, position, player);
    overlays(position);
    refreshHover(time);
    renderer.render(scene, camera);
  }

  requestAnimationFrame(frame);
}
if (location.hash === "#builds" || location.hash === "#study")
  edit(location.hash === "#study");
frame(previous);
$("loader").hidden = true;
