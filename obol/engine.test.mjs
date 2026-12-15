import test from "node:test";
import assert from "node:assert/strict";
import { Game, fresh, used, maxHp, fee, nextHit, price, quest, fare } from "./engine.mjs";
import { items, mobs, quests, skills, gods } from "./content.mjs";
import { entities, walkable } from "./province.mjs";

function fixture(state = fresh()) {
  const events = [],
    game = new Game(state, (m) => events.push(m));
  const cmd = (...args) => game.command(...args);
  const tick = (n = 1) => {
    while (n-- > 0) game.tick();
  };
  const until = (fn, n = 150) => {
    while (!fn() && n-- > 0) tick();
    assert.ok(fn(), "timed out at " + state.t);
  };
  function go(id) {
    cmd("interact", id);
    until(() => !state.path.length);
  }
  function festival(index) {
    go("cassius");
    cmd("quest", "customs", 0);
    cmd("quest", "festival", index);
  }
  return { s: state, game, cmd, events, tick, until, go, festival };
}
test("all actor positions are reachable from their zone entry", () => {
  for (let e of Object.values(entities)) {
    let { s, go, events } = fixture({ ...fresh(), zone: e.zone, z: e.zone === "cistern" ? 8 : 0 });
    go(e.id);
    assert.ok(walkable(s.zone, s.x, s.z), e.id);
    assert.ok(!events.some((m) => m.text?.includes("out of reach")), e.id);
  }
});
test("definition references resolve", () => {
  for (let e of Object.values(entities)) if (e.kind === "fight") assert.ok(mobs[e.model]);
  for (let g of Object.values(gods)) assert.ok(gods[g.rival]);
  for (let q of Object.values(quests))
    for (let step of Object.values(q.steps)) {
      assert.ok(entities[step.target]);
      for (let c of step.choices) {
        assert.ok(c.next === "done" || q.steps[c.next]);
        for (let i of Object.keys(c.reward || {})) assert.ok(items[i]);
      }
    }
});
test("customs, barge and stolen vintage quest, including eligibility and discount", () => {
  let { s, go, festival, cmd, tick } = fixture();
  cmd("quest", "customs", 0);
  assert.equal(s.journal.customs, "start");
  festival(0);
  cmd("quest", "festival", 0);
  assert.equal(s.journal.festival, "theft");
  go("docks");
  tick(6);
  assert.equal(s.bag.vintage, 1);
  go("cassius");
  cmd("quest", "festival", 0);
  assert.equal(s.journal.festival, "done");
  assert.equal(s.bag.skin, 1);
  assert.equal(price(s, "roast", "tavern"), 6);
  assert.ok(s.rep.Athena < 0);
  cmd("quest", "festival", 0);
  assert.equal(s.bag.skin, 1);
});
test("the inspector only accepts a fresh cultist kill", () => {
  let { s, go, cmd, festival, until } = fixture();
  s.kills.cultist = 4;
  festival(1);
  go("inspector");
  cmd("quest", "festival", 0);
  assert.equal(quest(s).target, "gate");
  cmd("quest", "festival", 0);
  assert.equal(s.journal.festival, "sting");
  go("gate");
  go("smuggler");
  until(() => !s.enemy);
  assert.equal(s.kills.cultist, 5);
  assert.equal(quest(s).target, "exit");
  go("exit");
  go("inspector");
  cmd("quest", "festival", 0);
  assert.ok(s.flags.library);
  assert.equal(s.bag.owl, 1);
});
test("forgery consumes both the wine and bribe", () => {
  const { s, go, cmd, tick, festival } = fixture();
  festival(2);
  go("vine0");
  tick(3);
  assert.equal(quest(s).target, "press");
  go("press");
  cmd("craft", "wine");
  go("cassius");
  cmd("quest", "festival", 0);
  assert.equal(s.bag.wine, undefined);
  assert.equal(s.bag.coin, 80);
  assert.ok(s.flags.favor);
});
test("fishing, bank, trading, smelting and gear occupy real slots", () => {
  let { s, go, cmd, tick } = fixture();
  go("lyra");
  cmd("quest", "catch", 0);
  cmd("fish");
  tick(8);
  go("lyra");
  cmd("quest", "catch", 0);
  assert.equal(s.bag.net, 1);
  go("bank");
  cmd("deposit", "coin", "all");
  assert.equal(s.bank.coin, 29);
  cmd("withdraw", "coin", "all");
  assert.ok(!s.bank.coin);
  go("merchant");
  cmd("buy", "bow");
  cmd("use", "bow");
  assert.equal(s.bag.shield, 1);
  assert.equal(s.gear.off, undefined);
  cmd("use", "shield");
  assert.equal(s.bag.bow, 1);
  assert.equal(s.gear.hand, undefined);
  go("mine");
  tick(4);
  go("tin");
  tick(4);
  go("forge");
  cmd("craft", "blade");
  assert.equal(s.bag.blade, 1);
  assert.ok(s.xp.Mining > 0);
});
test("failed exchanges never consume ingredients or drop equipment", () => {
  let { s, game, cmd } = fixture();
  s.bag = { coin: 1, bow: 1, fig: 26 };
  assert.equal(used(s.bag), 28);
  assert.equal(game.trade({ coin: 1 }, { bread: 2 }), false);
  assert.equal(s.bag.coin, 1);
  cmd("use", "bow");
  assert.equal(s.gear.hand, "knife");
  assert.equal(s.gear.off, "shield");
  assert.equal(game.trade({}, { coin: 4 }), true);
});
test("food delay, divine rivalry and zero-delay switching", () => {
  let { s, cmd } = fixture();
  s.hp = 10;
  cmd("use", "bread");
  assert.equal(s.hp, 22);
  assert.equal(s.ready, 2);
  cmd("pray", "Athena");
  cmd("use", "Ares");
  assert.equal(s.prayer, null);
  cmd("pray", "Athena");
  assert.equal(s.prayer, null);
  cmd("use", "water");
  cmd("pray", "Athena");
  assert.equal(s.prayer, "Athena");
  assert.equal(s.ready, 2);
});
test("prayer timing distinguishes passive guard and perfect impact", () => {
  let { s, go, tick, cmd } = fixture();
  go("bandit");
  cmd("pray", "Artemis");
  tick(4);
  assert.equal(s.hp, 47);
  assert.equal(s.favor, 28);
  cmd("pray", "Artemis");
  tick(3);
  cmd("pray", "Artemis");
  tick();
  assert.equal(s.favor, 28);
  assert.equal(s.hp, 47);
});
test("Tiberius alternates styles, warns on heavy ticks and can be perfectly blocked", () => {
  const { s, go, cmd, tick } = fixture();
  go("guard");
  cmd("quest", "debt", 0);
  go("gate");
  go("boss");
  const hits = new Set();
  let warning = false;
  for (let i = 0; i < 120 && s.enemy; i++) {
    let h = nextHit(s);
    if (s.prayer) cmd("pray", s.prayer);
    if (s.hazard) warning = true;
    if (h.ticks === 1) {
      hits.add(h.style);
      cmd("pray", h.style === "Melee" ? "Athena" : "Ares");
    }
    tick();
  }
  assert.equal(hits.size, 2);
  assert.ok(warning);
  assert.ok(s.bag.pike);
  assert.equal(s.favor, 32);
  go("exit");
  go("guard");
  cmd("quest", "debt", 0);
  assert.equal(s.journal.debt, "done");
});
test("death, payment options and 30 second fallback", () => {
  for (let method of ["pay", "gear", "bank", "bail"]) {
    const { s, go, cmd, until, tick } = fixture();
    go("gate");
    go("boss");
    until(() => s.zone === "styx");
    assert.equal(s.gear.hand, "knife");
    const cost = fare(s);
    s.bank.coin = 100;
    cmd("ferry", method, "hand");
    if (method === "bail") {
      tick(49);
      assert.equal(s.zone, "styx");
      tick();
    }
    if (method === "gear") assert.ok(!s.gear.hand);
    if (method === "pay") assert.equal(s.bag.coin, 15 - cost);
    if (method === "bank") assert.equal(s.bank.coin, 100 - cost * 3);
    assert.equal(s.zone, "port");
    assert.equal(s.hp, maxHp(s));
  }
});
test("temple services, price changes and penance", () => {
  const { s, go, cmd } = fixture();
  s.bag = { wine: 3, incense: 1, coin: 100 };
  go("shrine");
  cmd("bless", "Athena");
  assert.equal(s.xp.Piety, 24);
  cmd("priest", "Athena");
  assert.equal(s.bag.Athena, 3);
  assert.equal(s.xp.Piety, 24);
  assert.ok(fee(s, "Ares") > 5);
  cmd("penance", "Ares");
  assert.ok(s.rep.Ares > 0);
});
test("a running job survives JSON serialization with the same result", () => {
  const a = fixture();
  a.go("vine0");
  a.tick(1);
  const b = fixture(JSON.parse(JSON.stringify(a.s)));
  a.tick(23);
  b.tick(23);
  assert.deepEqual(a.s, b.s);
});
test("merchant orders consume goods and rotate independently", () => {
  const { s, cmd, go } = fixture();
  go("merchant");
  cmd("order", 0);
  assert.equal(s.orders, undefined);
  s.bag.meal = 2;
  cmd("order", 0);
  assert.equal(s.orders[0], 1);
  assert.equal(s.bag.coin, 36);
  assert.equal(s.xp.Fishing, 35);
  assert.equal(s.rep.Artemis, 2);
  assert.equal(s.rep.Dionysus, -1);
});
test("disengaging resets an unfinished encounter", () => {
  const { s, cmd, tick, go } = fixture();
  go("gate");
  go("boss");
  tick(4);
  cmd("stop");
  assert.equal(s.mobs.boss, undefined);
  go("boss");
  assert.equal(s.mobs.boss.hp, mobs.boss.hp);
});
