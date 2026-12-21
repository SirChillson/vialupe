import test from "node:test";
import assert from "node:assert/strict";
import {
  beds,
  defaults,
  falloff,
  scores,
  settings,
  spliceLoop,
  surface,
} from "./audio/catalog.mjs";
import { river, riverCenter, spring } from "./town.mjs";

test("Aegean Breeze returns to the opening beat at different device rates", () => {
  const track = scores.aegean;
  for (const sampleRate of [44100, 48000]) {
    const length = sampleRate * 146;
    const channels = [new Float32Array(length), new Float32Array(length)];
    const n = Math.round(sampleRate * track.overlap),
      period = 144 * sampleRate;
    for (const [i, x] of channels.entries()) {
      x[period] = 0.25;
      x[n - 1] = 0.5 - i;
      x[n] = 0.51 - i;
      x[period + n - 1] = -0.125;
    }
    const region = spliceLoop(
      {
        sampleRate,
        length,
        numberOfChannels: 2,
        getChannelData: (i) => channels[i],
      },
      track,
    );
    assert.equal(region.loopEnd - region.loopStart, 144);
    assert.equal(region.loopStart, 1.55);
    for (const x of channels) {
      assert.equal(x[period], 0.25);
      assert.equal(x[period + n - 1], x[n - 1]);
      assert.ok(Math.abs(x[n] - x[period + n - 1]) < 0.011);
    }
  }
});
test("loop edits reject missing tails and preserve the intro for short beds", () => {
  const source = {
    sampleRate: 1000,
    length: 5000,
    numberOfChannels: 1,
    getChannelData: () => new Float32Array(5000),
  };
  assert.throws(() => spliceLoop(source, scores.aegean), RangeError);
  const r = spliceLoop(source);
  assert.equal(r.loopStart, 0.65);
  assert.equal(r.loopEnd, 4.94);
});
test("changing distance and light selects local ambience and removes stowed torches", () => {
  const ear = { x: 0, y: 1.45, z: 0 };
  const torch = { handheld: true, active: false, position: { ...ear } };
  const levels = (night) =>
    Object.fromEntries(beds(ear, night, [torch]).map((b) => [b.key, b.volume]));
  assert.ok(levels(0).surf > 0);
  assert.equal(levels(0).crickets, 0);
  assert.ok(!levels(0).fire);
  torch.active = true;
  assert.ok(levels(0.5).fire > 0);
  assert.ok(levels(0.5).crickets < levels(1).crickets);
  ear.x = spring[0];
  assert.ok(levels(0).spring > 0);
  ear.z = river.crossings[1];
  ear.x = riverCenter(ear.z);
  assert.ok(levels(0).current > 0);
  assert.ok(!levels(0).surf && !levels(0).spring);
  const f = (y) => falloff(ear, { ...ear, y: ear.y + y }, 2, 6);
  assert.equal(f(1), 1);
  assert.equal(f(4), 0.5);
  assert.equal(f(7), 0);
});
test("footfalls match the quay, piers, countryside and two different bridge decks", () => {
  assert.equal(surface(0, 0), "stone");
  assert.equal(surface(-8, 0.29), "wood");
  assert.equal(surface(62, 0), "earth");
  assert.equal(surface(river.x, river.crossings[0]), "stone");
  assert.equal(surface(river.x, river.crossings[1]), "wood");
});
test("mixer preferences keep real zeros and recover from missing or malformed entries", () => {
  assert.deepEqual(settings(), defaults);
  assert.deepEqual(
    settings({
      music: 0,
      muted: true,
      effects: 104,
      interface: -1,
      ambience: "off",
    }),
    { ...defaults, music: 0, muted: true, effects: 100, interface: 0 },
  );
});
