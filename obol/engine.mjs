import { entities, route, walkable } from "./province.mjs";
import {
  items,
  skills,
  recipes,
  gods,
  quests,
  mobs,
  wares,
  tasks,
  orders,
  order,
} from "./content.mjs";
export const MS = 600,
  CAP = 28;
export function fresh() {
  return {
    version: 1,
    t: 0,
    x: 0,
    z: 0,
    zone: "port",
    look: { name: "Aster", skin: 0, color: 0, hair: 0, frame: 0, style: 0 },
    gear: { body: "tunic", hand: "knife", off: "shield" },
    bag: { coin: 15, bread: 1, fig: 2, water: 1, pick: 1, grapes: 1, Ares: 1 },
    bank: {},
    hp: 48,
    favor: 32,
    rep: Object.fromEntries(Object.keys(gods).map((k) => [k, 0])),
    xp: {},
    path: [],
    mobs: {},
    kills: {},
    flags: {},
    journal: { customs: "start", catch: "start", debt: "start" },
    tracked: "customs",
    hunt: {},
    charges: 3,
    ready: 0,
    prayer: null,
    wine: null,
  };
}
export const used = (bag) =>
  Object.entries(bag).reduce((a, [id, n]) => a + (items[id].stack ? 1 : n), 0);
export const level = (s, id) => 1 + Math.floor(Math.sqrt((s.xp[id] || 0) / 40));
export const combat = (s) =>
  Object.keys(skills)
    .slice(0, 4)
    .reduce((a, k) => a + level(s, k), -1);
export const maxHp = (s) => 42 + 2 * combat(s),
  maxFavor = (s) => 28 + 4 * level(s, "Piety");
export const has = (bag, cost) => Object.entries(cost).every(([id, n]) => (bag[id] || 0) >= n);
export function quest(s, id = s.tracked) {
  const q = quests[id],
    stage = s.journal[id],
    step = q?.steps[stage];
  if (!step) return null;
  let { target, hint } = step;
  if (step.turn) {
    if (step.kill ? s.kills[step.kill] > (s.hunt[id] || 0) : has(s.bag, step.need)) {
      target = step.turn;
      hint = "Return to " + entities[target].name + ".";
    } else if (stage === "fake") {
      if (s.bag.wine) {
        target = "merchant";
        hint = "Earn 5 obols by selling goods.";
      } else if (s.bag.grapes >= 2) {
        target = "press";
        hint = "Press grapes into table wine.";
      }
    }
  }
  let dest = entities[target];
  if (dest.zone !== s.zone)
    target = s.zone === "styx" ? "charon" : s.zone === "cistern" ? "exit" : "gate";
  return { ...step, name: q.name, id, stage, target, hint };
}
export const price = (s, id, shop) =>
  Math.ceil(items[id].price * (shop === "tavern" && s.flags.tavern ? 0.5 : 1));
export const fee = (s, g) => Math.max(1, 5 - Math.floor(s.rep[g] / 5));
export const fare = (s) =>
  Math.max(
    1,
    Math.ceil(
      (Object.values(s.gear).reduce((a, k) => a + items[k].price, 0) +
        Object.entries(s.bag).reduce(
          (a, [k, n]) => a + (k === "coin" ? 0 : items[k].price * n),
          0,
        )) *
        0.025,
    ),
  );
export const attackStyle = (s) => items[s.gear.hand]?.style || "Melee";
export const blocked = (s, g) => !!s.wine && gods[s.wine.id].rival === g;
export const nextHit = (s) => {
  let e = entities[s.enemy],
    m = mobs[e?.model],
    a = s.mobs[s.enemy];
  if (!m || !a) return null;
  return {
    style: m.phases?.[a.round % m.phases.length] || m.style,
    heavy: !!m.heavyEvery && (a.round + 1) % m.heavyEvery === 0,
    ticks: a.at - s.t,
  };
};
function change(bag, delta, sign = 1) {
  for (let [id, n] of Object.entries(delta)) {
    bag[id] = (bag[id] || 0) + n * sign;
    if (!bag[id]) delete bag[id];
  }
}
export class Game {
  constructor(state = fresh(), emit = () => {}) {
    this.s = state;
    this.emit = emit;
  }
  log(text, type = "Game") {
    this.emit({ type, text });
  }
  xp(id, n) {
    let s = this.s,
      before = level(s, id);
    if (id === "Piety" && s.flags.library) n *= 2;
    s.xp[id] = (s.xp[id] || 0) + n;
    this.emit({ type: "xp", id, n });
    if (level(s, id) > before) this.log(id + " reached level " + level(s, id) + "!", "Level");
  }
  trade(cost = {}, reward = {}) {
    let s = this.s;
    if (!has(s.bag, cost)) {
      this.log("You need " + describe(cost) + ".");
      return false;
    }
    let bag = { ...s.bag };
    change(bag, cost, -1);
    change(bag, reward);
    if (used(bag) > CAP) {
      this.log("Inventory full. Visit Hanno to bank your goods.");
      return false;
    }
    s.bag = bag;
    return true;
  }
  stop(full = true) {
    let s = this.s;
    s.path = [];
    s.action = null;
    s.visit = null;
    if (full) {
      if (s.enemy && !s.mobs[s.enemy]?.respawn) delete s.mobs[s.enemy];
      s.enemy = null;
      s.hazard = null;
      s.burst = false;
    }
  }
  warp(zone, x, z) {
    this.stop();
    let s = this.s;
    Object.assign(s, { zone, x, z, prayer: null });
    this.emit({ type: "warp", zone });
    if (zone === "styx") {
      s.visit = "charon";
      this.emit({ type: "visit", id: "charon" });
    }
  }
  objective(id, index) {
    const s = this.s,
      q = quest(s, id),
      choice = q?.choices[index];
    if (!choice || s.visit !== (q.turn || q.target) || (q.kill && !(s.kills[q.kill] > s.hunt[id])))
      return;
    if (!this.trade(q.need, choice.reward)) return;
    s.journal[id] = choice.next;
    if (choice.start) s.journal[choice.start] = "start";
    if (choice.hunt) s.hunt[id] = s.kills[choice.hunt] || 0;
    if (choice.flag) s.flags[choice.flag] = true;
    for (let [g, n] of Object.entries(choice.rep || {})) s.rep[g] += n;
    s.tracked =
      choice.start ||
      (choice.next === "done" ? Object.keys(s.journal).find((k) => quest(s, k)) : id);
    this.log(choice.reply || quest(s)?.hint || "The books are balanced.", "Quest");
    if (choice.next === "done")
      this.log(q.name + " complete! Received " + describe(choice.reward) + ".", "Level");
    this.emit({ type: "visit", id: s.visit, reply: choice.reply });
  }
  use(id) {
    let s = this.s,
      item = items[id];
    if (!s.bag[id]) return;
    if (item.slot) {
      let gear = { ...s.gear },
        refund = {};
      for (let k of Object.keys(gear))
        if (
          k === item.slot ||
          (item.two && k === "off") ||
          (item.slot === "off" && items[gear[k]].two)
        ) {
          let old = gear[k];
          refund[old] = (refund[old] || 0) + 1;
          delete gear[k];
        }
      if (!this.trade({ [id]: 1 }, refund)) return;
      gear[item.slot] = id;
      s.gear = gear;
      this.log("Equipped " + item.name + ".");
    } else if (item.heal) {
      if (s.hp >= maxHp(s)) return this.log("You are already at full health.");
      if (s.t < s.eatAt) return this.log("Finish chewing first.");
      this.trade({ [id]: 1 });
      s.hp = Math.min(maxHp(s), s.hp + item.heal);
      s.ready = Math.max(s.t, s.ready) + item.delay;
      s.eatAt = s.t + item.delay;
      this.log(item.name + " restores up to " + item.heal + " HP.", "Combat");
    } else if (item.god) {
      this.trade({ [id]: 1 });
      s.wine = { id, end: s.t + (s.gear.off === "skin" ? 120 : 100) };
      if (blocked(s, s.prayer)) s.prayer = null;
      this.log(gods[id].buff + ". " + gods[id].rival + " locked.", "Combat");
    } else if (id === "water" && s.wine) {
      this.trade({ water: 1 });
      s.wine = null;
      this.log("Your palate is clean. All gods available.");
    } else this.log(item.name + " — " + item.desc);
  }
  prayer(g) {
    const s = this.s;
    if (!gods[g]) return;
    if (blocked(s, g)) return this.log(g + " is locked. Drink vinegar water.");
    if (s.prayer === g) {
      s.prayer = null;
      return;
    }
    if (s.favor < 1) return this.log("Restore Favor at the fountain or shrine.");
    s.prayer = g;
    s.flick = s.t + 1;
  }
  interact(id) {
    const s = this.s,
      e = entities[id];
    if (!e || e.zone !== s.zone) return;
    if (s.mobs[id]?.respawn) return this.log("That enemy is recovering.");
    const ranged = e.kind === "fight" && attackStyle(s) !== "Melee";
    const range = ranged ? 5 : e.model === "fountain" ? 2.3 : 1.48;
    if (s.enemy && s.enemy !== id && e.kind !== "fight") {
      this.log("Disengage before leaving the fight.");
      return;
    }
    this.stop(s.enemy !== id);
    s.path = route(s.zone, s, e, range);
    s.action = { id, range };
    if (!s.path.length) this.arrive();
  }
  arrive() {
    let s = this.s,
      a = s.action,
      e = entities[a.id];
    if (Math.hypot(s.x - e.x, s.z - e.z) > a.range) {
      this.stop();
      return this.log("That spot is out of reach.");
    }
    if (e.kind === "fight") {
      if (!s.enemy) {
        const m = mobs[e.model];
        s.enemy = e.id;
        s.mobs[e.id] = { hp: s.mobs[e.id]?.hp || m.hp, round: 0, at: s.t + m.speed };
        this.log("Engaged " + e.name + ".", "Combat");
      }
      s.action = null;
    } else if (e.kind === "heal") {
      s.hp = maxHp(s);
      s.favor = maxFavor(s);
      s.action = null;
      this.log("Cool water restores health and Favor.");
    } else if (e.kind === "portal") {
      if (e.id === "gate") this.warp("cistern", 0, 8);
      else this.warp("port", 1, 16);
    } else if (tasks[e.kind] && e.kind !== "fish") this.work(e);
    else {
      s.action = null;
      s.visit = e.id;
      this.emit({ type: "visit", id: e.id });
    }
  }
  work(e) {
    let s = this.s;
    if (e.kind === "mine" && !s.bag.pick) {
      this.stop();
      return this.log("Bring a pick from Milo’s stall.");
    }
    let [skill, loot, xp, ticks] = tasks[e.kind];
    s.visit = null;
    s.action = {
      id: e.id,
      skill,
      loot: loot || e.model,
      xp,
      ticks: Math.max(2, ticks - Math.floor(level(s, skill) / 5)),
      remaining: e.kind === "steal" ? 1 : 5,
    };
    s.action.due = s.t + s.action.ticks;
    this.log(e.action + " • " + e.name, "Skills");
  }
  command(type, id, n) {
    const s = this.s,
      v = s.visit;
    if (s.bail) return;
    if (s.zone === "styx" && !["ferry", "interact", "look", "track"].includes(type)) return;
    switch (type) {
      case "look":
        s.look = { ...id };
        break;
      case "track":
        if (quest(s, id)) s.tracked = id;
        break;
      case "walk": {
        if (!Number.isInteger(id.x) || !Number.isInteger(id.z)) return;
        let stay =
          s.enemy && Math.hypot(id.x - entities[s.enemy].x, id.z - entities[s.enemy].z) <= 5.5;
        this.stop(!stay);
        s.path = route(s.zone, s, id);
        break;
      }
      case "interact":
        this.interact(id);
        break;
      case "stop":
        this.stop();
        break;
      case "use":
        this.use(id);
        break;
      case "remove":
        if (s.gear[id] && this.trade({}, { [s.gear[id]]: 1 })) delete s.gear[id];
        break;
      case "pray":
        this.prayer(id);
        break;
      case "special": {
        let a = s.mobs[s.enemy];
        if (!a) return this.log("Select an enemy first.");
        if (s.burst) return this.log("Special already primed.");
        if (!s.charges) return this.log("Special recharging.");
        if (s.gear.off === "net") {
          a.at += 3;
          this.log("Entangled for 3 ticks.", "Combat");
        } else if (items[s.gear.hand]?.two) {
          s.burst = true;
          s.ready = s.t + 1;
        } else return this.log("Equip a bow, pike or net for a special.");
        s.charges--;
        s.refill ??= s.t + 35;
        break;
      }
      case "fish":
        if (v === "lyra") this.work(entities[v]);
        break;
      case "quest":
        this.objective(id, n);
        break;
      case "order": {
        if (v !== "merchant" || !orders[id]) break;
        const job = order(s, +id);
        if (this.trade(job.cost, job.reward)) {
          s.orders ??= {};
          s.orders[id] = job.count + 1;
          this.xp(job.skill, 35);
          s.rep[job.patron] += 2;
          s.rep[gods[job.patron].rival]--;
          this.log(
            job.name + " paid " + job.reward.coin + " obols. " + job.patron + " +2.",
            "Trade",
          );
        }
        break;
      }
      case "buy":
        if (wares[v]?.includes(id) && this.trade({ coin: price(s, id, v) }, { [id]: 1 }))
          this.log("Bought " + items[id].name + ".", "Trade");
        break;
      case "sell":
        if (
          wares[v] &&
          items[id] &&
          id !== "coin" &&
          this.trade({ [id]: 1 }, { coin: Math.ceil(items[id].price / 2) })
        )
          this.log("Sold " + items[id].name + ".", "Trade");
        break;
      case "deposit":
      case "withdraw": {
        if (v !== "bank") break;
        const deposit = type === "deposit",
          source = deposit ? s.bag : s.bank;
        if (!source[id]) break;
        const amount = { [id]: n === "all" ? source[id] : 1 };
        if (deposit ? this.trade(amount) : this.trade({}, amount))
          change(s.bank, amount, deposit ? 1 : -1);
        break;
      }
      case "craft": {
        let r = recipes[v]?.find((r) => r[0] === id);
        if (r && this.trade(r[1], { [id]: 1 })) {
          this.xp(r[2], r[3]);
          this.log("Made " + items[id].name + ".", "Skills");
        }
        break;
      }
      case "restore":
        if (v === "shrine") {
          s.favor = maxFavor(s);
          this.log("Favor restored.");
        }
        break;
      case "bless":
      case "priest":
      case "penance": {
        if (v !== "shrine" || !gods[id]) break;
        if (type === "penance") {
          if (this.trade({ coin: 25 })) {
            s.rep[id] = Math.max(0, s.rep[id]) + 5;
            this.log("Your public apology amuses " + id + ".");
          }
          break;
        }
        const DIY = type === "bless",
          count = DIY ? 1 : Math.max(1, s.bag.wine || 0);
        if (
          this.trade(DIY ? { wine: 1, incense: 1 } : { wine: count, coin: count * fee(s, id) }, {
            [id]: count,
          })
        ) {
          if (DIY) {
            this.xp("Piety", 24);
            this.xp("Vintning", 18);
          }
          s.rep[id] += count;
          s.rep[gods[id].rival] -= count;
          this.log("Received " + count + " × " + items[id].name + ".", "Skills");
        }
        break;
      }
      case "ferry": {
        if (s.zone !== "styx") break;
        const cost = fare(s);
        if (id === "bail") {
          s.bail = 50;
          return;
        }
        if (id === "bank" && s.bank.coin >= cost * 3) change(s.bank, { coin: cost * 3 }, -1);
        else if (id === "pay" && this.trade({ coin: cost })) {
        } else if (id === "gear" && s.gear[n]) delete s.gear[n];
        else return this.log("Charon refuses the fare.");
        this.revive();
        break;
      }
    }
  }
  revive() {
    let s = this.s;
    this.warp("port", -6, -6);
    s.hp = maxHp(s);
    s.favor = maxFavor(s);
    this.log("Back among the living. For now.");
  }
  fight() {
    const s = this.s,
      id = s.enemy,
      e = entities[id],
      a = s.mobs[id],
      m = mobs[e.model],
      style = attackStyle(s);
    let perfect = false;
    if (
      !s.path.length &&
      style === "Melee" &&
      Math.hypot(s.x - e.x, s.z - e.z) > 1.5 &&
      !s.hazard
    ) {
      s.path = route(s.zone, s, e, 1.5);
    }
    if (s.t >= s.ready && Math.hypot(s.x - e.x, s.z - e.z) <= (style === "Melee" ? 1.5 : 5.1)) {
      if (style === "Magic" && blocked(s, "Athena")) {
        if (s.t % 4 === 0) this.log("Magic locked. Cleanse or switch weapons.", "Combat");
      } else {
        let strong =
          { Magic: "Melee", Melee: "Ranged", Ranged: "Magic" }[style] === nextHit(s).style;
        let boosted = gods[s.wine?.id]?.buff.startsWith(style);
        let damage = Math.round(
          (2 + (items[s.gear.hand]?.power || 0) + level(s, style) + (s.t % 3)) *
            (strong ? 1.3 : 1) *
            (boosted ? 1.5 : 1) *
            (s.burst ? 2.5 : 1),
        );
        s.burst = false;
        a.hp -= damage;
        s.ready = s.t + 3;
        this.emit({ type: "hit", id, damage });
        this.xp(style, Math.min(damage, a.hp + damage) * 2);
        if (a.hp <= 0) {
          a.respawn = s.t + (id === "boss" ? 35 : 14);
          s.kills[e.model] = (s.kills[e.model] || 0) + 1;
          let loot = { ...m.loot };
          if (!this.trade({}, loot)) {
            if (loot.coin) this.trade({}, { coin: loot.coin });
            this.log("You left the non-coin loot behind.");
          }
          this.log(e.name + " defeated. Loot • " + describe(loot), "Combat");
          this.stop();
          return false;
        }
      }
    }
    let h = nextHit(s);
    if (h.heavy && h.ticks === 3 && !s.hazard) {
      s.hazard = { x: s.x, z: s.z };
      this.log("Asset Seizure! Leave the gold tiles.", "Combat");
    }
    if (h.ticks <= 0) {
      let defended = gods[s.prayer]?.style === h.style;
      perfect = defended && s.flick === s.t;
      let missed =
        h.heavy && s.hazard && Math.max(Math.abs(s.hazard.x - s.x), Math.abs(s.hazard.z - s.z)) > 1;
      let def = Object.values(s.gear).reduce((n, k) => n + (items[k].def || 0), 0);
      let damage =
        perfect || missed
          ? 0
          : Math.max(
              1,
              Math.round((m.hit * (h.heavy ? 2 : 1) - def) * (defended && !h.heavy ? 0.22 : 1)),
            );
      if (defended) this.xp("Piety", perfect ? 20 : 5);
      s.hp -= damage;
      this.emit({ type: "hit", id: "player", damage });
      this.log(
        perfect
          ? "Perfect block! No Favor spent."
          : missed
            ? "You evade Asset Seizure."
            : e.name + " hits for " + damage + ".",
        "Combat",
      );
      a.round++;
      a.at = s.t + m.speed;
      s.hazard = null;
      if (s.hp <= 0) {
        s.hp = 0;
        s.wine = null;
        delete s.mobs[id];
        this.warp("styx", 0, 2);
      }
    }
    return perfect;
  }
  tick() {
    let s = this.s;
    s.t++;
    if (s.bail && !--s.bail) this.revive();
    if (s.wine?.end <= s.t) {
      s.wine = null;
      this.log("The wine wears off.");
    }
    if (s.refill && s.t >= s.refill) {
      s.charges++;
      s.refill = s.charges < 3 ? s.t + 35 : null;
    }
    for (let [id, m] of Object.entries(s.mobs)) if (m.respawn <= s.t) delete s.mobs[id];
    if (s.path.length) Object.assign(s, s.path.shift());
    if (!s.path.length && s.action) {
      const a = s.action;
      if (!a.skill) this.arrive();
      else if (a.due <= s.t) {
        let n = a.loot === "grapes" && level(s, a.skill) >= 3 ? 2 : 1;
        if (this.trade({}, { [a.loot]: n })) {
          this.xp(a.skill, a.xp);
          this.log("Gathered " + n + " × " + items[a.loot].name + ".", "Skills");
          if (--a.remaining) a.due = s.t + a.ticks;
          else this.stop();
        } else this.stop();
      }
    }
    let perfect = s.enemy && this.fight();
    if (s.prayer && !perfect) {
      s.favor = Math.max(0, s.favor - (s.gear.off === "owl" ? 0.5 : 1));
      if (s.prayer === "Dionysus" && s.t % 2 === 0) s.hp = Math.min(maxHp(s), s.hp + 1);
      if (!s.favor) s.prayer = null;
    } else if (!s.enemy && s.zone === "port" && s.t % 4 === 0)
      s.favor = Math.min(maxFavor(s), s.favor + 1);
    if (
      s.zone !== "styx" &&
      ((s.wine?.id === "Dionysus" && s.t % 4 === 0) || (!s.enemy && s.t % 10 === 0))
    )
      s.hp = Math.min(maxHp(s), s.hp + (s.wine?.id === "Dionysus" ? 2 : 1));
  }
}
export const describe = (bag) =>
  Object.entries(bag)
    .map(([k, n]) => n + " " + items[k].name)
    .join(", ");
