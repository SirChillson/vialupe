import * as T from "three";
import { encounter, spacing } from "./combat.mjs";
import { capacity, maxHP } from "./livelihood.mjs";
import { dropPoint } from "./pickups.mjs";
import { boar } from "./boar.mjs";
import { armory, ease } from "./characters/melee.mjs";
import { floorY } from "./town.mjs";
import { shortestTurn } from "./navigation.mjs";
import { BEAT } from "./travel.mjs";
import { V, sin, pi } from "./shapes.mjs";

function health() {
  const layer = document.createElement("div");
  layer.className = "world vitality";
  layer.innerHTML = "<div><i></i></div><b hidden></b>";
  layer.hidden = true;
  document.body.append(layer);
  const fill = layer.querySelector("i"),
    hit = layer.querySelector("b");
  let last = -10;
  return {
    hit(t, n) {
      last = t;
      hit.textContent = String(n);
      hit.classList.toggle("glance", n === 0);
    },
    show(t, camera, position, lift, value, total, active) {
      const age = t - last;
      layer.hidden = !active && age > 1;
      if (layer.hidden) return;
      const p = position.clone();
      p.y += lift;
      p.project(camera);
      if (Math.abs(p.z) > 1) {
        layer.hidden = true;
        return;
      }
      layer.style.left = (p.x + 1) * 50 + "%";
      layer.style.top = (1 - p.y) * 50 + "%";
      fill.style.width = (value * 100) / total + "%";
      hit.hidden = age >= 0.94;
      if (!hit.hidden) {
        hit.style.transform =
          "translate(-50%," +
          (32 - 22 * age) +
          "px) scale(" +
          (1 + 0.28 * Math.exp(-12 * age)) +
          ")";
        hit.style.opacity = String(1 - ease(0.58, 0.94, age));
      }
    },
  };
}

let audio;
function unlock() {
  if (!window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume();
  } catch {}
}
function impact(type) {
  if (audio?.state !== "running") return;
  const start = audio.currentTime;
  const notes = {
    miss: [[610, 140, 0.024, 0.13]],
    block: [
      [196, 94, 0.12, 0.19],
      [424, 286, 0.085, 0.145],
      [1333, 719, 0.06, 0.079],
    ],
    hit: [
      [175, 50, 0.16, 0.2],
      [451, 178, 0.058, 0.095],
    ],
    grunt: [
      [127, 58, 0.067, 0.33],
      [86, 47, 0.07, 0.32],
    ],
  };
  for (const [hz, to, vol, d] of notes[type]) {
    const osc = audio.createOscillator(),
      env = audio.createGain();
    osc.type = type === "grunt" ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(hz, start);
    osc.frequency.exponentialRampToValueAtTime(to, start + d);
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(vol, start + 0.009);
    env.gain.exponentialRampToValueAtTime(0.0001, start + d);
    osc.connect(env).connect(audio.destination);
    osc.start(start);
    osc.stop(start + d + 0.01);
  }
}

export function hunt(scene, world, account, travel) {
  const s = account.life,
    fight = encounter(s, world.nav),
    dress = armory(scene),
    hp = health();
  const models = new Map();
  for (const [i, m] of fight.herd.entries()) {
    const model = boar(scene, m.spec, i),
      root = model.root;
    const target = {
      id: m.id,
      kind: "beast",
      root,
      point: m.point,
      name: m.spec.name + " (Lv " + m.spec.level + ")",
      height: m.spec.size,
      examine: m.spec.examine,
      get reach() {
        return spacing(s, m.spec);
      },
      verb: "Attack",
      verbs: ["attack"],
    };
    root.userData.targetId = m.id;
    root.position.set(m.point[0], floorY(...m.point), m.point[1]);
    root.rotation.y = m.yaw;
    models.set(m.id, {
      ...model,
      target,
      m,
      bar: health(),
      hit: -10,
      bite: -10,
      repelled: -10,
      connected: -10,
      killed: -10,
      rage: -10,
    });
    world.targets.set(m.id, target);
  }
  world.beasts = fight.herd;
  const ring = new T.Mesh(
    new T.RingGeometry(0.82, 0.9, 40),
    new T.MeshBasicMaterial({
      color: 0xff7c36,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
    }),
  );
  scene.add(ring);
  ring.rotation.x = -pi / 2;
  ring.visible = false;
  let swing = -10,
    hurt = -10,
    block = -10,
    style = s.style,
    guard = 0,
    swingId,
    warningId,
    warning = -10;
  function update(t, dt, actor, shop, say, busy) {
    const view = travel.view,
      now = travel.snapshot;
    // Timestamp the action at its simulation boundary even if the
    // rendering frame arrived a little late.
    const at = t - (view.at - now.at) * 0.001;
    const events = fight.step(now.at / BEAT, now.point, view.focus);
    let dirty = false,
      landed = false;
    for (const e of events) {
      const model = models.get(e.id);
      switch (e.type) {
        case "swing":
          swing = at;
          style = e.style;
          swingId = e.weapon;
          break;
        case "charge":
          warning = at;
          warningId = e.id;
          model.rage = at;
          model.bite = at + 1.2;
          ring.position.set(e.aim[0], floorY(...e.aim) + 0.038, e.aim[1]);
          impact("grunt");
          break;
        case "lunge":
          model.bite = at;
          break;
        case "strike":
          impact(e.damage ? "hit" : "miss");
          model.bar.hit(t, e.damage);
          if (e.damage) {
            model.hit = at;
            dirty = true;
          }
          for (const gain of e.gains)
            if (gain.up) say(gain.skill + " is now level " + gain.level + ".");
          break;
        case "hurt":
          if (e.avoided) break;
          hp.hit(t, e.damage);
          if (e.blocked) {
            block = model.repelled = at;
            impact("block");
          } else {
            hurt = model.connected = at;
            dirty = true;
            impact("hit");
          }
          break;
        case "heal":
          dirty = true;
          break;
        case "slain":
          model.killed = at;
          impact("grunt");
          for (const id of e.drops) {
            if (s.ground.length >= capacity) {
              say("Too many items on the ground. Pick some up first.");
              break;
            }
            s.ground.push({
              id,
              qty: 1,
              point: dropPoint(world.nav, model.m.point, s.ground),
            });
          }
          landed = true;
          dirty = true;
          travel.send({ type: "release" });
          break;
        case "defeat":
          travel.respawn([0, 0.29]);
          shop.stop();
          shop.close();
          say("The dockhands carried you home. You kept your belongings.");
          swing = hurt = block = -10;
          guard = 0;
          dirty = true;
          break;
      }
    }
    if (landed) world.sites.sync(s);
    if (dirty) {
      account.save();
      shop.combatRefresh(landed);
    }
    const focus = fight.active;
    if (!focus || focus.id !== warningId) warning = -10;
    const age = swingId === s.equipment.weapon?.id ? t - swing : 10;
    const ready = fight.attacking || (age < 0.94 && !view.route);
    guard += ((ready ? 1 : 0) - guard) * (1 - Math.exp(-(ready ? 14 : 8) * dt));
    if (!ready && guard < 0.001) guard = 0;
    const bite = focus ? t - models.get(focus.id).bite : 10;
    ring.visible = !!focus && t - warning < 1.8;
    if (ring.visible) ring.material.opacity = 0.64 + 0.29 * sin(16 * t);
    for (const model of models.values()) {
      const { m, root, target } = model;
      target.point = m.point;
      target.verbs = m.dead ? [] : ["attack"];
      root.visible = !m.dead || t - model.killed < 1.36;
      if (!root.visible) continue;
      const [x, z] = m.point;
      const goal = V(x, floorY(x, z), z),
        dist = goal.distanceTo(root.position);
      const d = Math.min(dist, dt * (m === focus ? 1.89 : 0.55));
      if (dist > 2.3) root.position.copy(goal);
      else if (dist > 0) root.position.lerp(goal, d / dist);
      root.rotation.y +=
        shortestTurn(root.rotation.y, m.yaw) * (1 - Math.exp(-9 * dt));
      const attack = t - model.bite,
        charge = t - model.rage,
        injury = t - model.hit;
      const rebound = t - model.repelled,
        through = t - model.connected;
      const dead = m.dead ? ease(0, 0.48, t - model.killed) : 0;
      if (m.dead) root.position.y -= ease(0.83, 1.36, t - model.killed);
      model.pose(
        t,
        d,
        Math.min(1, dist * 7),
        ease(0.29, 0.6, attack) * (1 - ease(0.68, 1.03, attack)),
        ease(0, 0.24, charge) * (1 - ease(1.47, 1.8, charge)),
        ease(0, 0.08, injury) * (1 - ease(0.1, 0.32, injury)),
        dead,
        Math.hypot(view.point[0] - x, view.point[1] - z),
        ease(0.124, 0.318, rebound) * (1 - ease(0.375, 0.73, rebound)),
        ease(0, 0.102, through) * (1 - ease(0.115, 0.31, through)),
      );
    }
    dress(actor, s, t, {
      busy,
      guard,
      style,
      swing: age,
      hurt: t - hurt,
      block: t - block,
      incoming: ease(0.31, 0.59, bite) * (1 - ease(0.61, 0.78, bite)),
    });
  }
  function project(t, camera, pos, actor) {
    hp.show(
      t,
      camera,
      pos,
      actor.height + 0.17,
      s.hp,
      maxHP(s),
      !!fight.active,
    );
    for (const { root, bar, m } of models.values())
      bar.show(
        t,
        camera,
        root.position,
        m.spec.size + 0.18,
        m.hp,
        m.spec.hp,
        m === fight.active,
      );
  }
  return { fight, unlock, update, project };
}
