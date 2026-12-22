// Tick domain only. The presenter consumes events, never rolls damage or XP.
import { wielded, styles, shield } from "./arsenal.mjs";
import { rank, maxHP, gainXP } from "./livelihood.mjs";

export const pasture = [-2, 26];
export const beasts = {
  boar: {
    name: "Wild boar",
    level: 3,
    hp: 9,
    guard: { stab: 7, slash: 9, crush: 8 },
    type: "stab",
    attack: 7,
    max: 2,
    ticks: 5,
    size: 1,
    loot: [
      ["pork", 1],
      ["tusk", 0.26],
    ],
    examine:
      "It has dug up the boundary stone. Nobody has volunteered to put it back.",
  },
  tusker: {
    name: "Old Tusk",
    level: 7,
    hp: 19,
    guard: { stab: 16, slash: 11, crush: 13 },
    type: "stab",
    attack: 12,
    max: 3,
    ticks: 5,
    size: 1.24,
    loot: [
      ["pork", 1],
      ["tusk", 1],
    ],
    charge: 5,
    examine: "The orchard wall has a gap exactly his width.",
  },
};
export const spawns = [
  ["boar", 0.7, 25.8],
  ["boar", 3.45, 29.1],
  ["boar", -2.6, 32.6],
  ["boar", 0.9, 36.8],
  ["tusker", 7.6, 35.6],
];
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const bearing = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
// Approach, pursuit and the damage checks all measure centre to centre.
// Larger snouts need more room, independently of which blade is drawn.
const nose = (spec) => (spec.size - 1) * 0.85;
export const spacing = (s, spec) => wielded(s).reach + nose(spec);
const biteRange = 1.8;

export function stats(s) {
  const w = wielded(s);
  const skill = (id) =>
    rank(s.xp[id]) +
    8 +
    (s.style === "Balanced" ? 1 : id === s.style ? styles[id].bonus : 0);
  const bonuses = { attack: w.accuracy, damage: w.power };
  const defenses = {};
  for (const type of ["stab", "slash", "crush"]) {
    bonuses[type] =
      s.equipment.offhand?.id === "shield" ? shield.defenses[type] : 0;
    defenses[type] = skill("Defense") * (64 + bonuses[type]);
  }
  const [move, type] = w.moves[s.style];
  // A Strength level buys comparable sustained damage at every cadence.
  // A heavy weapon commits more ticks and gets more damage per swing.
  const scaled = ((skill("Strength") - 9) * w.ticks) / 12;
  return {
    move,
    type,
    bonuses,
    attack: skill("Attack") * (64 + bonuses.attack),
    defenses,
    guard: defenses.stab,
    max: 1 + bonuses.damage + Math.round(scaled),
    ticks: w.ticks,
    reach: w.reach,
  };
}
export function chance(attack, guard) {
  return attack > guard
    ? 1 - (guard + 2) / (2 * (attack + 1))
    : attack / (2 * (guard + 1));
}
function roll(rng, attack, guard, max) {
  return rng() < chance(attack, guard) ? 1 + Math.floor(rng() * max) : 0;
}
export function train(s, style, dealt) {
  if (!dealt) return [];
  const before = maxHP(s);
  const units = dealt * 4 + s.vitalityRemainder;
  s.vitalityRemainder = units % 3;
  const gains = [];
  if (style === "Balanced") {
    // Rotate the leftover points so even one-damage hits conserve XP.
    const melee = Object.keys(styles);
    const total = 4 * dealt;
    for (let i = 0; i < 3; i++) {
      const extra = (i - s.sharedCursor + 3) % 3 < total % 3;
      gains.push(gainXP(s, melee[i], Math.floor(total / 3) + Number(extra)));
    }
    s.sharedCursor = (s.sharedCursor + total) % 3;
  } else gains.push(gainXP(s, style, 4 * dealt));
  gains.push(gainXP(s, "Vitality", Math.floor(units / 3)));
  s.hp += maxHP(s) - before;
  return gains;
}
export function encounter(s, nav, rng = Math.random) {
  const herd = spawns.map(([type, x, z], i) => ({
    id: "game-" + i,
    type,
    spec: beasts[type],
    home: [x, z],
    point: [x, z],
    yaw: i * 1.8,
    hp: beasts[type].hp,
    next: 0,
    dead: 0,
    steps: 0,
    rest: 3 + i * 2,
    goal: null,
  }));
  let active = null,
    attacking = false,
    hit = null,
    reply = null,
    ready = 0,
    now = 0,
    meal = 0,
    regen = 0;
  const inReach = (p, m, r) =>
    gap(p, m.point) <= r + 0.21 + nose(m.spec) && nav.clear(p, m.point);
  function leave() {
    if (active) active.rest = now + 5;
    active = null;
    attacking = false;
    hit = reply = null;
  }
  function interrupt() {
    // A ground click stops auto-attacking. A committed charge still lands
    // at the chosen point, so stepping aside has a physical consequence.
    attacking = false;
    hit = null;
  }
  function engage(id, point) {
    const m = herd.find((b) => b.id === id);
    if (!m || m.dead || !inReach(point, m, biteRange)) return false;
    if (active !== m) {
      leave();
      active = m;
      m.goal = null;
      m.steps = 0;
      m.next = Math.max(m.next, now + 3);
    }
    attacking = true;
    return true;
  }
  // Negative steps back away while keeping the same facing.
  function stepTo(m, p, d) {
    const dist = gap(m.point, p);
    if (dist < 0.001) return;
    const f = Math.min(1, d / dist);
    const q = m.point.map((v, i) => v + (p[i] - v) * f);
    if (!nav.clear(m.point, q)) {
      m.goal = null;
      return;
    }
    m.yaw = bearing(m.point, p);
    m.point = q;
  }
  function roam(m, i, focus) {
    if (m.dead) {
      if (now < m.dead) return;
      m.dead = 0;
      m.point = m.home.slice();
      m.hp = m.spec.hp;
      m.rest = now + 4;
    }
    if (focus === m.id || now < m.rest) return;
    if (m.hp < m.spec.hp) m.hp++;
    if (!m.goal) {
      const a = (i * 7 + now) * 2.39996;
      const r = 1.34 + 0.51 * Math.sin(a * 4);
      const q = [m.home[0] + Math.sin(a) * r, m.home[1] + Math.cos(a) * r];
      m.goal = nav.clear(m.point, q) ? q : m.home.slice();
    }
    stepTo(m, m.goal, 0.33);
    if (!m.goal || gap(m.point, m.goal) < 0.01) {
      m.goal = null;
      m.rest = now + 5 + ((now + i) % 8);
    }
  }
  function step(beat, point, focus) {
    if (beat <= now) return [];
    now = beat;
    const events = [];
    herd.forEach((m, i) => {
      if (m !== active) roam(m, i, focus);
    });
    if (!active) {
      if (now >= regen && s.hp < maxHP(s)) {
        s.hp++;
        regen = now + 9;
        events.push({ type: "heal" });
      }
      return events;
    }
    const m = active,
      b = m.spec;
    regen = now + 12;
    const dist = gap(point, m.point);
    if (dist > 5 || gap(point, m.home) > 6 || !nav.clear(point, m.point)) {
      leave();
      return [{ type: "escape" }];
    }
    const event = (type, data = {}) => events.push({ type, id: m.id, ...data });
    m.yaw = bearing(m.point, reply?.aim ?? point);
    if (hit && now >= hit.at) {
      if (inReach(point, m, hit.reach)) {
        const damage = Math.min(
          m.hp,
          roll(rng, hit.attack, b.guard[hit.type] * 64, hit.max),
        );
        m.hp -= damage;
        event("strike", {
          damage,
          contact: hit.type,
          gains: train(s, hit.style, damage),
        });
        if (!m.hp) {
          m.dead = now + 24;
          const drops = [];
          for (const [id, chance] of b.loot) if (rng() < chance) drops.push(id);
          event("slain", { drops });
          leave();
          return events;
        }
      }
      hit = null;
    }
    if (reply && now >= reply.at) {
      const charge = reply.aim;
      const lands = charge
        ? gap(point, charge) < 0.89
        : inReach(point, m, biteRange);
      const damage = !lands
        ? 0
        : charge
          ? b.charge
          : roll(rng, b.attack * 64, stats(s).defenses[b.type], b.max);
      s.hp = Math.max(0, s.hp - damage);
      // The accuracy contest already includes Defense, stance and shield.
      // Only a defended contact triggers a block. A dodge has no contact.
      event("hurt", {
        damage,
        avoided: !lands,
        blocked: lands && damage === 0,
      });
      reply = null;
      if (!s.hp) {
        s.hp = maxHP(s);
        m.hp = b.hp;
        leave();
        event("defeat");
        return events;
      }
    }
    // Hold a selected target while the predicted approach finishes. After
    // a weapon change, let the animal give ground or close the gap.
    if (!attacking && focus === m.id) return events;
    const distance = spacing(s, b);
    if (!reply && attacking && dist < distance - 0.12 && dist > 0.001) {
      stepTo(m, point, Math.max(-0.38, dist - distance));
    }
    if (!reply && !inReach(point, m, wielded(s).reach)) {
      if (!attacking && dist > 3.2) {
        leave();
        event("escape");
        return events;
      }
      stepTo(m, point, Math.min(0.72, Math.max(0, dist - distance)));
      return events;
    }
    if (
      attacking &&
      !hit &&
      now >= ready &&
      inReach(point, m, wielded(s).reach)
    ) {
      const info = stats(s);
      hit = { ...info, style: s.style, at: now + 1 };
      ready = now + info.ticks;
      event("swing", { weapon: s.equipment.weapon?.id, style: s.style });
    }
    if (!reply && now >= m.next && inReach(point, m, biteRange)) {
      const charge = b.charge && ++m.steps % 3 === 2;
      reply = {
        at: now + (charge ? 3 : 1),
        aim: charge ? point.slice() : null,
      };
      m.next = now + b.ticks + (charge ? 2 : 0);
      event(charge ? "charge" : "lunge", { aim: reply.aim });
    }
    return events;
  }
  return {
    herd,
    engage,
    interrupt,
    step,
    leave,
    get active() {
      return active;
    },
    get attacking() {
      return attacking;
    },
    get canEat() {
      return now >= meal;
    },
    eat() {
      meal = now + 3;
      if (active) ready = Math.max(now, ready) + 2;
    },
  };
}
