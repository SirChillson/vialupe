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
import { shieldGrip } from "./arms.mjs";
import { socket } from "./characters/grip.mjs";
import { armory } from "./characters/melee.mjs";
import { citizen } from "./citizen.mjs";
import { group, V } from "./shapes.mjs";
import { createTravel, RUN, WALK } from "./travel.mjs";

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
  for (const id of ["shield", "dagger", "shortSword"])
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
  s.bag[s.bag.indexOf(null)] = { id: "fish", qty: 1 };
  assert.ok(act(s, { type: "unequip", id: "dagger" }).error);
  s.bag[get(s, "fish")] = null;
  assert.ifError(act(s, { type: "unequip", id: "dagger" }).error);
  assert.deepEqual(s.equipment, {
    weapon: null,
    offhand: { id: "shield", qty: 1 },
  });
  assert.deepEqual(readLife(s), s);
});

test("gear bonuses exclude player levels and shield-only combat keeps unarmed attacks", () => {
  const s = ready();
  const bare = stats(s);
  assert.ifError(equip(s, "shield").error);
  const guarded = stats(readLife(s));
  assert.equal(guarded.attack, bare.attack);
  assert.equal(guarded.type, "crush");
  assert.ok(guarded.defenses.stab > bare.defenses.stab);
  assert.deepEqual(guarded.bonuses, {
    attack: 0,
    damage: 0,
    stab: 24,
    slash: 26,
    crush: 18,
  });
  assert.ifError(equip(s, "shortSword").error);
  s.xp.Attack = 10000;
  s.style = "Defense";
  assert.deepEqual(stats(s).bonuses, {
    attack: 18,
    damage: 2,
    stab: 24,
    slash: 26,
    crush: 18,
  });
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
  assert.equal(maxHP(s), 10);
  train(s, "Defense", 48);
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
      for (const style of Object.keys(weapons[id].moves)) {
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
          if (!frame) assert.ok(direction.y < -0.2, "lowered at rest");
          if (frame === 19) {
            if (weapons[id].moves[style][1] === "stab")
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
              : buckler.localToWorld(V(-shieldGrip.offset, 0, 0));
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

test("defense resolves a block on contact, separately from hits and missed lunges", () => {
  for (const outcome of ["block", "hit", "avoid"]) {
    const s = ready("shortSword");
    equip(s, "shield");
    const fight = encounter(s, open, () => (outcome === "hit" ? 0 : 0.99));
    const m = fight.herd[0],
      p = [m.point[0] + spacing(s, m.spec), m.point[1]];
    fight.engage(m.id, p);
    fight.step(1, p, m.id);
    fight.step(2, p, m.id);
    assert.ok(fight.step(3, p, m.id).some((e) => e.type === "lunge"));
    if (outcome === "avoid") {
      fight.interrupt();
      p[0] += 1;
    }
    const hit = fight.step(4, p, null).find((e) => e.type === "hurt");
    assert.equal(hit.blocked, outcome === "block");
    assert.equal(hit.avoided, outcome === "avoid");
    assert.equal(hit.damage > 0, outcome === "hit");
    assert.equal(s.hp, 10 - hit.damage);
  }
});

test("the torso leads a descending cut and both longsword hands travel through the strike", () => {
  for (const build of [0, 1, 2]) {
    const scene = group(),
      pose = armory(scene),
      actor = citizen(scene, { build }, { ground: false });
    const s = ready("longSword");
    function at(t) {
      actor.animate(t, 1 / 60);
      pose(actor, s, t, { guard: 1, swing: t, style: "Strength", hurt: 10 });
      const { joint, fore } = actor.rig.arms[0],
        sword = scene.getObjectByName("longSword");
      return {
        shoulder: joint.getWorldPosition(V()),
        elbow: fore.getWorldPosition(V()),
        lead: sword.localToWorld(V()),
        rear: sword.localToWorld(V(0, -0.187, 0)),
        tip: sword.localToWorld(V(0, 1.1, 0)),
      };
    }
    const high = at(0.3),
      drive = at(0.46),
      contact = at(0.6);
    assert.ok(drive.shoulder.z - high.shoulder.z > 0.24);
    assert.ok(
      drive.tip.y - drive.lead.y > 0.8,
      "hands move out while blade is still high",
    );
    assert.ok(contact.elbow.z - high.elbow.z > 0.49);
    assert.ok(contact.lead.z - high.lead.z > 0.5);
    assert.ok(
      contact.rear.z - high.rear.z > 0.255,
      "pommel hand cannot act as a fixed hinge",
    );
    assert.ok(contact.tip.y < 0.91);
  }
});

test("armed carries follow the stride, counter-swing the shield and keep both hands on a moving hilt", () => {
  for (const build of [0, 1, 2]) {
    const scene = group(),
      pose = armory(scene),
      actor = citizen(scene, { build }, { ground: false });
    for (const id of ["shortSword", "longSword"])
      for (const run of [false, true]) {
        const s = ready(id);
        if (id === "shortSword") equip(s, "shield");
        const speed = run ? 3.92 : 1.64;
        const front = [],
          rear = [];
        for (let i = 0; i < 120; i++) {
          actor.animate(i / 60, 1 / 60, speed / 60, run);
          pose(actor, s, i / 60, {
            guard: 0,
            swing: 10,
            style: "Strength",
            hurt: 10,
          });
          const weapon = scene.getObjectByName(id);
          const { wrist, width } = actor.rig.arms[1];
          const fist = wrist.children.find(
            (c) => c.name === "Grip" && c.visible,
          );
          const two = id === "longSword";
          const hand = fist.localToWorld(
            socket(1, width, two ? 0.027 : 0.023, two),
          );
          const handle = two
            ? weapon.localToWorld(V(0, -0.187, 0))
            : scene
                .getObjectByName("shield")
                .localToWorld(V(-shieldGrip.offset, 0, 0));
          assert.ok(hand.distanceTo(handle) < 0.003);
          if (i >= 45) {
            front.push(weapon.position.z);
            rear.push(handle.z);
          }
        }
        const spread = Math.max(...front) - Math.min(...front);
        if (id === "longSword") assert.ok(spread > 0.1);
        else {
          assert.ok(spread > 0.23);
          assert.ok(
            rear[front.indexOf(Math.min(...front))] -
              rear[front.indexOf(Math.max(...front))] >
              0.2,
          );
        }
      }
  }
});

test("a sword can turn a lunge aside and return to the next attack without flipping the wrists", () => {
  for (const build of [0, 1, 2]) {
    const scene = group(),
      animate = armory(scene),
      actor = citizen(scene, { build }, { ground: false });
    for (const id of ["longSword", "shortSword"])
      for (const style of ["Attack", "Strength"]) {
        const s = ready(id);
        const sword = scene.getObjectByName(id);
        for (const concurrent of [false, true]) {
          const previous = [];
          for (let i = -18; i <= 47; i++) {
            const t = i / 60;
            actor.animate(t, 1 / 60);
            animate(actor, s, t, {
              guard: 1,
              swing: concurrent ? t : 10,
              style,
              hurt: 10,
              block: t,
              incoming: Math.max(0, Math.min(1, 1 + t * 3.5, 1 - t * 5)),
            });
            const axis = V(0, 1, 0).applyQuaternion(sword.quaternion);
            if (i === 11 && !concurrent) {
              assert.ok(
                Math.abs(axis.x) > 0.74 && Math.abs(axis.y) < 0.33,
                "present the blade across the charge",
              );
              assert.ok(
                sword.position.y < 0.97,
                "intercept at the animal's height",
              );
            }
            if (i === 36 && concurrent)
              assert.ok(
                axis.z > 0.83 && axis.y < -0.15,
                "make the next attack on time",
              );
            for (const [j, arm] of actor.rig.arms.entries()) {
              if (j === 1 && id !== "longSword") continue;
              const fist = arm.wrist.children.find(
                (c) => c.name === "Grip" && c.visible,
              );
              const q = fist.getWorldQuaternion(sword.quaternion.clone());
              if (previous[j])
                assert.ok(
                  previous[j].angleTo(q) < 0.43,
                  "no snap between parry and attack",
                );
              previous[j] = q;
              const grip = fist.localToWorld(
                socket(arm.a, arm.width, 0.027, true),
              );
              assert.ok(
                grip.distanceTo(sword.localToWorld(V(0, -0.187 * j, 0))) <
                  0.003,
              );
            }
          }
        }
      }
  }
});

test("weapons travel low with relaxed elbows and lift into a separate guard", () => {
  for (const build of [0, 1, 2]) {
    const scene = group(),
      pose = armory(scene);
    for (const id of ["dagger", "shortSword", "longSword"]) {
      const actor = citizen(scene, { build }, { ground: false }),
        s = ready(id);
      if (id === "shortSword") equip(s, "shield");
      const sword = scene.getObjectByName(id);
      const { arms, fit, pelvis } = actor.rig;
      const previous = [];
      for (let frame = 0; frame < 160; frame++) {
        const t = frame / 60,
          speed = frame < 15 ? 0 : frame < 75 ? 1.64 : 3.92;
        const guard = 1 - Math.exp(-14 * Math.max(0, t - 2.3));
        actor.animate(t, 1 / 60, guard ? 0 : speed / 60, speed > 2 && !guard);
        pose(actor, s, t, { guard, swing: 10, style: "Strength", hurt: 10 });
        const tip = sword.localToWorld(V(0, weapons[id].length + 0.127, 0));
        assert.ok(tip.y > 0.12, "point clears the ground");
        if (!guard) {
          assert.ok(
            sword.position.y / fit.height < pelvis.position.y + 0.19,
            "no waist-high ready pose while travelling",
          );
          for (const { joint, fore, wrist } of arms) {
            const elbow = fore.getWorldPosition(V());
            const upper = elbow.clone().sub(joint.getWorldPosition(V()));
            assert.ok(
              upper.y / fit.height < -0.17,
              "elbow hangs below shoulder",
            );
            assert.ok(
              upper.angleTo(wrist.getWorldPosition(V()).sub(elbow)) < 1.5,
              "elbow stays open",
            );
          }
        }
        for (const [i, { wrist }] of arms.entries()) {
          const grip = wrist.children.find(
            (c) => c.name === "Grip" && c.visible,
          );
          if (!grip) continue;
          const q = grip.getWorldQuaternion(sword.quaternion.clone());
          if (previous[i])
            assert.ok(previous[i].angleTo(q) < 0.43, "smooth lift from a run");
          previous[i] = q;
        }
      }
      assert.ok(
        V(0, 1, 0).applyQuaternion(sword.quaternion).y > 0.85,
        "upright in guard",
      );
    }
  }
});

test("the cutting edge leads the last part of a slash", () => {
  for (const build of [0, 1, 2]) {
    const scene = group(),
      pose = armory(scene),
      actor = citizen(scene, { build }, { ground: false });
    for (const id of ["shortSword", "longSword"]) {
      const s = ready(id),
        sword = scene.getObjectByName(id);
      let last;
      for (let frame = 30; frame <= 36; frame++) {
        const t = frame / 60;
        actor.animate(t, 1 / 60);
        pose(actor, s, t, { guard: 1, swing: t, hurt: 10, style: "Strength" });
        const p = sword.localToWorld(V(0, 0.72, 0));
        if (last) {
          const axis = V(0, 1, 0).applyQuaternion(sword.quaternion);
          const edge = V(-1, 0, 0).applyQuaternion(sword.quaternion);
          const across = p.clone().sub(last).projectOnPlane(axis);
          assert.ok(
            edge.angleTo(across) < 0.19,
            "edge follows the cutting plane",
          );
        }
        last = p;
      }
    }
  }
});

test("the shield rides the forearm from a running carry through a block", () => {
  for (const weapon of [null, "shortSword"])
    for (const build of [0, 1, 2]) {
      const scene = group(),
        pose = armory(scene),
        actor = citizen(scene, { build }, { ground: false });
      const s = ready(weapon);
      equip(s, "shield");
      actor.root.position.set(-3, 1, 6);
      actor.root.rotation.y = 1.2;
      const shield = scene.getObjectByName("shield");
      const band = shield.getObjectByName("Forearm strap");
      const { joint, fore, wrist } = actor.rig.arms[1];
      for (let i = 0; i < 150; i++) {
        const t = i / 60;
        const speed = i < 20 || i >= 90 ? 0 : i < 50 ? 1.64 : 3.92;
        actor.animate(t, 1 / 60, speed / 60, speed > 2);
        pose(actor, s, t, {
          guard: 1 - Math.exp(-14 * Math.max(0, t - 1.5)),
          style: "Defense",
          block: t - 1.85,
          swing: 10,
          hurt: 10,
        });
        const elbow = fore.getWorldPosition(V()),
          pivot = wrist.getWorldPosition(V());
        const shoulder = joint.getWorldPosition(V());
        if (i < 90) {
          const spread =
            actor.root.worldToLocal(elbow.clone()).x -
            actor.root.worldToLocal(shoulder).x;
          assert.ok(
            Math.abs(spread) < 0.08,
            "carry elbow stays close to the ribs",
          );
        }
        const e = shield.worldToLocal(elbow),
          w = shield.worldToLocal(pivot);
        assert.ok(
          w.x < band.position.x && e.x > band.position.x,
          "strap sits between wrist and elbow",
        );
        for (const point of [w, e])
          assert.ok(
            Math.hypot(point.y, point.z) < 0.003,
            "forearm stays on the grip and strap axis",
          );
      }
    }
});

test("arm swing follows the opposite knee and ankle through the stride", () => {
  // Measure final joint positions after grip solving. Each side has its
  // own carry height and reach, so compare movement about its own mean.
  function correlation(a, b) {
    const center = (xs) => {
      const mean = xs.reduce((s, x) => s + x, 0) / xs.length;
      return xs.map((x) => x - mean);
    };
    const dot = (x, y) => x.reduce((sum, v, i) => sum + v * y[i], 0);
    const x = center(a),
      y = center(b);
    return dot(x, y) / Math.sqrt(dot(x, x) * dot(y, y));
  }
  for (const build of [0, 1, 2]) {
    const scene = group(),
      pose = armory(scene);
    for (const run of [false, true]) {
      const actor = citizen(
        scene,
        { build },
        { ground: false, motion: { phase: 0, blend: 1, run: Number(run) } },
      );
      const { arms, legs, fit } = actor.rig;
      const distance = ((run ? 2.686 : 1.483) * fit.height) / 48;
      const dt = distance / (run ? RUN : WALK);
      const z = (joint) => joint.getWorldPosition(V()).z;
      for (const id of [null, "dagger", "shortSword", "longSword"]) {
        const s = ready(id);
        if (id === "shortSword") equip(s, "shield");
        const frames = [];
        for (let frame = 0; frame < 48; frame++) {
          actor.animate(frame * dt, dt, distance, run);
          pose(actor, s, frame * dt, { guard: 0, swing: 10, hurt: 10 });
          frames.push(
            arms.map(({ fore, wrist }, i) => ({
              elbow: z(fore),
              hand: z(wrist),
              knee: z(legs[i].knee),
              ankle: z(legs[i].foot),
            })),
          );
        }
        // The pommel hand follows the lead hand on a two-handed blade.
        for (const side of id === "longSword" ? [0] : [0, 1])
          for (const arm of ["elbow", "hand"])
            for (const leg of ["knee", "ankle"]) {
              const sync = correlation(
                frames.map((f) => f[side][arm]),
                frames.map((f) => f[1 - side][leg]),
              );
              assert.ok(
                sync > 0.88,
                `${id} build ${build} run ${run} side ${side} ${arm}/${leg} ${sync}`,
              );
            }
      }
    }
  }
});
