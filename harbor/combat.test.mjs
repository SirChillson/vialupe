import test from "node:test";
import assert from "node:assert/strict";
import {
  act,
  createLife,
  readLife,
  used,
  count,
  maxHP,
} from "./livelihood.mjs";
import { profile, profileKey } from "./profile.mjs";
import { kit, styles, weapons } from "./arsenal.mjs";
import { encounter, stats, train, spacing } from "./combat.mjs";
import { socket } from "./characters/grip.mjs";
import { armory } from "./characters/melee.mjs";
import { citizen } from "./citizen.mjs";
import { group, V } from "./shapes.mjs";
import { createTravel } from "./travel.mjs";

const open = { clear: () => true };
const get = (s, id) => s.bag.findIndex((v) => v?.id === id);
const equip = (s, id) => act(s, { type: "equip", index: get(s, id) });
function ready(id) {
  const s = createLife();
  assert.ifError(act(s, { type: "kit" }).error);
  if (id) assert.ifError(equip(s, id).error);
  return s;
}
test("wood kit migrates once and waits for room on full saves", () => {
  const life = createLife();
  life.bag.fill({ id: "fish", qty: 1 });
  const storage = new Map([[profileKey, JSON.stringify({ life })]]);
  const io = {
    getItem: (k) => storage.get(k),
    setItem: (k, v) => storage.set(k, v),
  };
  const p = profile(io);
  assert.equal(count(p.life, "fish"), 28);
  assert.ok(act(p.life, { type: "kit" }).error);
  p.life.bag.fill(null, 0, 4);
  assert.ifError(act(p.life, { type: "kit" }).error);
  p.save();
  const again = profile(io).life;
  assert.equal(used(again), 28);
  assert.equal(count(again, "fish"), 24);
  assert.ok(act(again, { type: "kit" }).error);
  for (const id of kit) assert.equal(count(again, id), 1);
});
test("one-handers accept a shield, changing hands is lossless and capacity checked", () => {
  const s = ready();
  assert.ok(equip(s, "shield").error);
  for (const id of ["dagger", "shield", "shortSword"])
    assert.ifError(equip(s, id).error);
  assert.equal(s.equipment.offhand.id, "shield");
  for (let i = 0; i < 28; i++) s.bag[i] ??= { id: "fish", qty: 1 };
  const copy = structuredClone(s);
  assert.ok(equip(s, "longSword").error);
  assert.deepEqual(s, copy);
  s.bag[get(s, "fish")] = null;
  assert.ifError(equip(s, "longSword").error);
  assert.equal(count(s, "shield"), 1);
  assert.equal(count(s, "shortSword"), 1);
  assert.equal(s.equipment.offhand, null);
  assert.ok(equip(s, "shield").error);
  assert.ok(equip(s, "torch").error);
  assert.deepEqual(readLife(s), s);
  assert.ifError(equip(s, "dagger").error);
  assert.ifError(equip(s, "shield").error);
  assert.ok(act(s, { type: "unequip", id: "dagger" }).error);
  s.bag[get(s, "fish")] = null;
  assert.ifError(act(s, { type: "unequip", id: "dagger" }).error);
  assert.deepEqual(s.equipment, { weapon: null, offhand: null });
});
test("skill XP stays independent, including fractional Vitality credit through saves", () => {
  let s = ready("shortSword");
  for (const id of Object.keys(styles)) {
    assert.ifError(act(s, { type: "stance", id }).error);
    train(s, id, 1);
    s = readLife(s);
    assert.equal(s.style, id);
  }
  assert.deepEqual(s.xp, {
    Fishing: 0,
    Cooking: 0,
    Attack: 4,
    Defense: 4,
    Strength: 4,
    Vitality: 4,
  });
  train(s, "Strength", 21);
  assert.equal(s.xp.Attack, 4);
  assert.equal(s.xp.Vitality, 32);
  assert.equal(maxHP(s), 11);
  assert.equal(s.hp, 11);
});
test("attack interval is weapon-specific and repeated ticks cannot duplicate a strike", () => {
  for (const id of ["dagger", "shortSword", "longSword"]) {
    const s = ready(id),
      fight = encounter(s, open, () => 0),
      m = fight.herd[0];
    const p = [m.point[0] + 1.1, m.point[1]];
    assert.ok(fight.engage(m.id, p));
    const hits = [];
    for (let i = 1; i <= 15; i++) {
      if (fight.step(i, p, m.id).some((e) => e.type === "strike")) hits.push(i);
      assert.deepEqual(fight.step(i, p, m.id), []);
    }
    assert.equal(hits[0], 2);
    assert.equal(hits[1] - hits[0], weapons[id].ticks);
    assert.equal(s.xp.Attack, hits.length * 4);
  }
});
test("overkill is capped, the kill drops once, dead targets cannot be engaged and later respawn", () => {
  const s = ready("longSword"),
    fight = encounter(s, open, () => 0.45),
    m = fight.herd[0];
  const p = [m.point[0] + 1.14, m.point[1]];
  m.hp = 1;
  assert.ok(fight.engage(m.id, p));
  fight.step(1, p, m.id);
  s.style = "Defense";
  const result = fight.step(2, p, m.id);
  assert.deepEqual(result.at(-1).drops, ["pork"]);
  assert.equal(s.xp.Attack, 4);
  assert.equal(s.xp.Defense, 0);
  assert.equal(fight.engage(m.id, p), false);
  for (let i = 3; i <= 26; i++)
    assert.ok(!fight.step(i, p, null).some((e) => e.type === "slain"));
  assert.equal(m.hp, m.spec.hp);
});
test("Old Tusk commits to a location, ground movement interrupts the swing and can evade the charge", () => {
  for (const dodge of [true, false]) {
    const s = ready("dagger"),
      fight = encounter(s, open, () => 0.99),
      m = fight.herd.at(-1);
    const p = [m.point[0] + 1.2, m.point[1]];
    assert.ok(fight.engage(m.id, p));
    let warning;
    for (let i = 1; i <= 8; i++)
      for (const e of fight.step(i, p, m.id))
        if (e.type === "charge") warning = e;
    assert.deepEqual(warning.aim, p);
    if (dodge) {
      fight.interrupt();
      p[1] += 1.4;
    }
    for (let i = 9; i <= 11; i++) fight.step(i, p, null);
    assert.equal(s.hp, dodge ? 10 : 5);
    fight.interrupt();
    fight.step(12, [20, 31], null);
    assert.equal(fight.active, null);
  }
});
test("food restores HP and holds off attacks, defeat clears aggro, gear and XP survive", () => {
  const s = ready("shortSword"),
    fight = encounter(s, open, () => 0),
    m = fight.herd[0];
  s.hp = 2;
  s.bag[10] = { id: "chop", qty: 1 };
  act(s, { type: "eat", index: 10 });
  assert.equal(s.hp, 8);
  const p = [m.point[0] - 1.13, m.point[1]];
  fight.engage(m.id, p);
  fight.step(1, p, m.id);
  fight.eat();
  assert.ok(!fight.canEat);
  s.hp = 1;
  fight.step(2, p, m.id);
  fight.step(3, p, m.id);
  const defeat = fight.step(4, p, m.id);
  assert.ok(defeat.some((e) => e.type === "defeat"));
  assert.equal(fight.active, null);
  assert.equal(s.hp, 10);
  assert.ok(fight.canEat);
  assert.equal(s.xp.Attack, 4);
  assert.equal(s.equipment.weapon.id, "shortSword");
  const travel = createTravel({ route: (_, q) => [q] }, new Map(), p);
  travel.send({ type: "walk", point: [9, 9] });
  travel.advance(720);
  travel.respawn([0, 0.29]);
  travel.advance(950);
  assert.deepEqual(travel.view.point, [0, 0.29]);
  assert.equal(travel.snapshot.at, 1200);
});
test("stance and shield change the right rolls", () => {
  const s = ready("shortSword"),
    a = stats(s);
  s.style = "Strength";
  const b = stats(s);
  assert.ok(b.max > a.max && b.attack < a.attack);
  s.style = "Defense";
  const c = stats(s);
  assert.ok(c.guard > b.guard);
  equip(s, "shield");
  assert.ok(stats(s).guard > c.guard);
});
test("both hands stay on the longsword throughout the swing on all three builds", () => {
  for (const build of [0, 1, 2]) {
    const scene = group(),
      pose = armory(scene),
      actor = citizen(scene, { build }, { ground: false }),
      s = ready("longSword");
    actor.root.position.set(-7, 1.3, 32);
    actor.root.rotation.y = 1.35;
    for (let i = 0; i < 100; i++) {
      actor.animate(i / 60, 1 / 60);
      pose(actor, s, i / 60, {
        busy: false,
        guard: Math.min(i / 12, 1),
        swing: i / 60,
        hurt: 10,
        style: "Strength",
        moving: 0,
      });
      const weapon = scene.children.find((o) => o.visible && o !== actor.root);
      for (const { a, wrist, width } of actor.rig.arms) {
        const grip = wrist.getObjectByName("Grip");
        const hand = grip.localToWorld(socket(a, width, 0.027, true));
        assert.ok(
          hand.distanceTo(weapon.localToWorld(V(0, a === 1 ? -0.187 : 0, 0))) <
            0.008,
        );
      }
    }
  }
});

test("approach and pursuit keep a blade's length of space on either boar, including swaps", () => {
  for (const index of [0, -1]) {
    const s = ready("dagger"),
      fight = encounter(s, open, () => 0.98),
      m = fight.herd.at(index);
    const distance = () => spacing(s, m.spec);
    const target = {
      id: m.id,
      verbs: ["attack"],
      point: m.point,
      get reach() {
        return distance();
      },
    };
    const travel = createTravel(
      { ...open, free: () => true },
      new Map([[m.id, target]]),
      [m.point[0] - 5, m.point[1]],
    );
    assert.ok(travel.send({ type: "act", verb: "attack", id: m.id }));
    assert.equal(travel.advance(3600)[0].verb, "attack");
    const p = travel.snapshot.point;
    const gap = () => Math.hypot(p[0] - m.point[0], p[1] - m.point[1]);
    assert.ok(gap() > 1.45 && Math.abs(gap() - distance()) < 1e-6);
    assert.ok(fight.engage(m.id, p));
    assert.equal(fight.step(1, p, m.id)[0].type, "swing");
    equip(s, "longSword");
    const events = fight.step(2, p, m.id);
    assert.equal(events[0].type, "strike");
    assert.ok(gap() > 1.75 && Math.abs(gap() - distance()) < 1e-6);
    assert.ok(fight.step(3, p, m.id).some((e) => e.type === "lunge"));
    equip(s, "dagger");
    const reply = fight.step(4, p, m.id).find((e) => e.type === "hurt");
    assert.ok(!reply.avoided && reply.damage === 0);
    assert.ok(Math.abs(gap() - distance()) < 1e-6);
  }
});

test("guard, slash and thrust keep the wrists aligned, even during a simultaneous block", () => {
  for (const build of [0, 1, 2]) {
    const scene = group(),
      pose = armory(scene),
      actor = citizen(scene, { build }, { ground: false });
    for (const id of ["shortSword", "longSword", "dagger"]) {
      const s = ready(id);
      const shield = id !== "longSword";
      if (shield) equip(s, "shield");
      const sword = scene.getObjectByName(id),
        buckler = scene.getObjectByName("shield");
      for (const style of ["Attack", "Strength"]) {
        s.style = style;
        const previous = [];
        for (let frame = 0; frame <= 88; frame++) {
          const t = frame / 60;
          actor.animate(t, 1 / 60);
          pose(actor, s, t, {
            guard: Math.min(t * 6, 1),
            swing: t,
            style,
            hurt: 10,
            block: t - 0.6,
            incoming: Math.max(0, 1 - Math.abs(t - 0.6) * 4),
          });
          const direction = V(0, 1, 0).applyQuaternion(sword.quaternion);
          if (!frame) assert.ok(direction.y > 0.85, "upright at rest");
          if (frame === 19) {
            if (style === "Attack" || id === "dagger")
              assert.ok(direction.z > 0.9, "level the point before extending");
            else assert.ok(direction.z < 0, "cock the blade back");
          }
          if (frame === 36)
            assert.ok(
              direction.z > 0.83 && direction.y < -0.15,
              "strike down toward the boar",
            );
          for (const [
            i,
            { a, wrist, fore, width },
          ] of actor.rig.arms.entries()) {
            const fist = wrist.children.find(
              (c) => c.name === "Grip" && c.visible,
            );
            const blade = i === 0 || !shield;
            const hand = fist.localToWorld(
              socket(a, width, blade ? 0.027 : 0.023, blade),
            );
            const expected = blade
              ? sword.localToWorld(V(0, -0.187 * i, 0))
              : buckler.position;
            assert.ok(
              hand.distanceTo(expected) < 0.003,
              "hands stay on handles",
            );
            const pivot = wrist.getWorldPosition(V());
            const arm = pivot.clone().sub(fore.getWorldPosition(V()));
            assert.ok(
              arm.angleTo(hand.sub(pivot)) < 1,
              "wrist is not folded back",
            );
            const q = fist.getWorldQuaternion(sword.quaternion.clone());
            if (previous[i])
              assert.ok(previous[i].angleTo(q) < 0.43, "no sudden wrist flips");
            previous[i] = q;
          }
          if (shield) {
            for (const y of [-0.13, 0, 0.11, 0.22, 0.43]) {
              const p = buckler.worldToLocal(sword.localToWorld(V(0, y, 0)));
              if (Math.abs(p.z - 0.13) < 0.07)
                assert.ok(Math.hypot(p.x, p.y) > 0.35, "blade clears shield");
            }
          }
        }
      }
    }
  }
});

test("a block covers the centre line and a damaging hit rocks the torso back", () => {
  const scene = group(),
    actor = citizen(scene, {}, { ground: false }),
    pose = armory(scene),
    s = ready("shortSword");
  equip(s, "shield");
  const sample = (hurt, block) => {
    actor.animate(1, 1 / 60);
    pose(actor, s, 1, { guard: 1, swing: 10, style: "Defense", hurt, block });
    return {
      tilt: actor.rig.torso.rotation.x,
      shield: scene.getObjectByName("shield").position.clone(),
    };
  };
  const idle = sample(10, 10),
    hit = sample(0.1, 10),
    block = sample(10, 0.1);
  assert.ok(block.shield.x < idle.shield.x - 0.12);
  assert.ok(block.shield.z > hit.shield.z + 0.06);
  assert.ok(hit.tilt < block.tilt - 0.09);
});
