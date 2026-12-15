import { test } from "node:test";
import assert from "node:assert/strict";
import { Game, MS } from "./engine.mjs";
import { Motion, footPose, STRIDE } from "./motion.mjs";
import { Vector3 } from "three";
import { actor } from "./actors.mjs";

const near = (value, expected, tolerance = 1e-7) =>
  assert.ok(Math.abs(value - expected) < tolerance, value + " vs " + expected);

function setup() {
  const game = new Game();
  const s = game.s;
  const motion = new Motion();
  let elapsed = 0;
  function render(ms) {
    motion.plan(s, elapsed / MS);
    elapsed += ms;
    while (elapsed >= MS) {
      elapsed -= MS;
      game.tick();
    }
    motion.sample(s, elapsed / MS, ms / 1000);
  }
  render(0);
  return { game, s, motion, render };
}

test("movement begins on the first frame and crosses every tick at constant speed", () => {
  for (const fps of [30, 60, 90, 120, 144]) {
    const { s, motion, render, game } = setup();
    game.command("walk", { x: -6, z: 0 });
    let prev = motion.x;
    for (let i = 1; i <= fps * 3; i++) {
      render(1000 / fps);
      near(prev - motion.x, 1000 / fps / MS);
      assert.equal(motion.moving, true);
      assert.equal(Number.isInteger(s.x), true);
      assert.equal(motion.z, 0);
      prev = motion.x;
    }
    near(motion.x, -5);
    render(620);
    near(motion.x, -6);
    render(200);
    assert.equal(motion.weight, 0);
    assert.equal(s.x, -6);
  }
});

test("a late click never teleports, including one-tile walks", () => {
  const { s, motion, render, game } = setup();
  render(595);
  game.command("walk", { x: 1, z: 0 });
  render(16);
  assert.equal(s.x, 1);
  assert.ok(motion.x > 0 && motion.x < 0.04);
  render(500);
  near(motion.x, 1);
});

test("dropped frames preserve corners and diagonal stride distance", () => {
  const { s, motion, render } = setup();
  s.path = [
    { x: 1, z: 1 },
    { x: 1, z: 2 },
    { x: 2, z: 2 },
  ];
  render(755);
  near(motion.x, 1);
  near(motion.z, 1 + 155 / MS);
  near(motion.distance, Math.SQRT2 + 155 / MS);
  render(1045);
  near(motion.x, 2);
  near(motion.z, 2);
  near(motion.distance, Math.SQRT2 + 2);
});

test("rerouting, stopping and equipment changes do not snap the model", () => {
  const { game, s, motion, render } = setup();
  game.command("walk", { x: 3, z: 0 });
  render(300);
  near(motion.x, 0.5);
  game.command("remove", "off");
  render(60);
  near(motion.x, 0.6);
  game.command("walk", { x: -4, z: 0 });
  const before = motion.yaw;
  render(16);
  assert.ok(motion.x < 0.6 && motion.x > 0.55);
  assert.ok(Math.abs(motion.yaw - before) < 1);
  render(600);
  const at = motion.x;
  game.command("stop");
  render(16);
  assert.ok(Math.abs(motion.x - at) < 0.04);
  render(600);
  near(motion.x, s.x);
  game.warp("cistern", 0, 8);
  render(16);
  near(motion.x, 0);
  near(motion.z, 8);
  near(motion.distance, 0);
});

test("the stance foot is stationary in world space while the other clears the floor", () => {
  const hero = actor(null, "player");
  const stance = hero.legs[0],
    swing = hero.legs[1];
  const { game, motion, render } = setup();
  game.command("walk", { x: 0, z: 5 });
  render(STRIDE * MS);
  const pos = new Vector3();
  for (let i = 0; i <= 30; i++) {
    if (i) render((STRIDE * MS) / 60);
    hero.root.position.z = motion.z;
    hero.legs.forEach(({ thigh, shin, foot }, k) => {
      const pose = footPose(motion, k);
      thigh.position.y = 0.81 + motion.bob;
      thigh.rotation.x = pose.hip;
      shin.rotation.x = pose.knee;
      foot.rotation.x = pose.ankle;
    });
    stance.foot.getWorldPosition(pos);
    near(pos.y, 0.1);
    near(pos.z, STRIDE * 1.25);
    if (i === 15) assert.ok(swing.foot.getWorldPosition(pos).y > 0.23);
  }
});

test("animation leaves game data and action timing unchanged", () => {
  const { game, motion, s, render } = setup();
  game.command("interact", "cassius");
  const copy = structuredClone(s);
  render(500);
  assert.deepEqual(s, copy);
  render(650);
  assert.ok(!s.visit);
  render(50);
  assert.equal(s.visit, "cassius");
  near(motion.x, s.x);
  near(motion.z, s.z);
});
