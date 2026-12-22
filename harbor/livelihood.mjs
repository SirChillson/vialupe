import { transfer, readVault } from "./vault.mjs";
import { skillCheck, succeeds } from "./skill-check.mjs";
import {
  rank,
  threshold,
  restoreXP,
  curveVersion,
  maxXP,
} from "./progression.mjs";
export { rank, threshold };
import {
  arms,
  kit,
  equip,
  styles,
  wielded,
  weapons,
  selectStyle,
  recallStyle,
} from "./arsenal.mjs";
// Content and simulation in world ticks. Renderer, clock and DOM live outside this file.
export const capacity = 28;
export const items = {
  ...arms,
  ash: {
    name: "Ash",
    stack: true,
    about: "The cat has withdrawn his offer to help with the washing-up.",
  },
  pork: {
    name: "Boar cut",
    about: "A thick cut of wild pork. Roast it at the quayside grill.",
  },
  chop: {
    name: "Roast chop",
    food: 6,
    about: "Crackling on one side. Charcoal on the other.",
  },
  tusk: {
    name: "Boar tusk",
    about: "Ione buys these for the carver who makes her hairpins.",
  },
  coin: {
    name: "Obols",
    stack: true,
    about: "Good at any counter in Portus Debitum.",
  },
  torch: {
    name: "Pitch torch",
    slot: "offhand",
    about:
      "Pine heartwood bound in pitch-soaked linen. Equip it to light the way.",
  },
  line: {
    name: "Flax handline",
    about:
      "Enough for sardines. The fish stall keeps spare lines for newcomers.",
  },
  rod: {
    name: "Reed rod",
    work: { Fishing: { points: 4, ticks: -1 } },
    about:
      "For sardines and mullet. Faster than a handline, with a better hook.",
  },
  net: {
    name: "Weighted net",
    work: { Fishing: { points: 8, ticks: -2 } },
    about:
      "Unfurls at the cove for octopus. The fastest way to catch sardines.",
  },
  bait: {
    name: "Sandworms",
    stack: true,
    about: "One worm per cast at the outer pilings.",
  },
  thyme: {
    name: "Wild thyme",
    stack: true,
    about: "A pinch goes a long way on hot coals.",
  },
  fish: {
    name: "Sardine",
    about:
      "Silver as a new coin. The wine bar pays four obols for it hot off the grill.",
  },
  mullet: {
    name: "Red mullet",
    plural: "red mullet",
    about: "Two gold stripes along its flanks. Best with fresh thyme.",
  },
  octopus: {
    name: "Octopus",
    plural: "octopuses",
    about: "You check the lid twice.",
  },
  pearl: {
    name: "Rose pearl",
    about:
      "Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer.",
  },
  grilled: {
    name: "Grilled sardine",
    food: 4,
    about: "Salty fingers for the rest of the day.",
  },
  roast: {
    name: "Thyme mullet",
    plural: "thyme mullet",
    food: 8,
    about: "A good reason to get up before sunrise.",
  },
  skewer: {
    name: "Octopus skewer",
    food: 14,
    about: "Crisp at the edges, tender in the middle.",
  },
};
export const waters = {
  shallows: {
    name: "Inner pier",
    catch: "fish",
    level: 1,
    base: 70,
    mastery: 4,
    gear: ["line", "rod", "net"],
    ticks: 7,
    xp: 12,
    point: [-7.1, -1.69],
    landing: [-7.1, -2.87],
  },
  pilings: {
    name: "Outer pilings",
    catch: "mullet",
    level: 2,
    base: 51,
    mastery: 9,
    gear: ["rod"],
    cost: { bait: 1 },
    ticks: 8,
    xp: 16,
    point: [-7.92, -5.43],
    landing: [-7.92, -4.31],
  },
  cove: {
    name: "Potter’s cove",
    catch: "octopus",
    level: 4,
    base: 22,
    mastery: 14,
    gear: ["net"],
    ticks: 9,
    xp: 24,
    point: [-6.69, 5.51],
    landing: [-5.14, 5.62],
  },
};
export const recipes = {
  chop: { level: 1, base: 70, mastery: 6, cost: { pork: 1 }, ticks: 5, xp: 15 },
  grilled: {
    level: 1,
    base: 80,
    mastery: 4,
    cost: { fish: 1 },
    ticks: 4,
    xp: 12,
  },
  roast: {
    level: 2,
    base: 65,
    mastery: 9,
    cost: { mullet: 1, thyme: 1 },
    ticks: 5,
    xp: 16,
  },
  skewer: {
    level: 4,
    base: 55,
    mastery: 12,
    cost: { octopus: 1, thyme: 1 },
    ticks: 6,
    xp: 20,
  },
};
export const merchants = {
  fish: {
    name: "Thaleia’s stall",
    stock: { line: 0, bait: 1, rod: 14, net: 62, fish: 5 },
    buys: { fish: 2, mullet: 6, octopus: 11, pearl: 34 },
    line: "I’ll buy anything from the sea. Except sandals. I’ve got my own.",
  },
  fruit: {
    name: "Ione’s stall",
    stock: { thyme: 2, grilled: 7 },
    buys: { tusk: 9, pork: 3, fish: 1, mullet: 4, grilled: 3, roast: 8 },
    line: "Rub a sprig between your fingers. There. Now imagine that on a mullet.",
  },
  counter: {
    name: "The wine bar",
    stock: { grilled: 6, roast: 14, skewer: 24 },
    buys: { chop: 7, grilled: 4, roast: 10, skewer: 17, pearl: 24 },
    line: "The first table’s still waiting on its supper. What have you got?",
  },
};
export const skills = [
  "Fishing",
  "Cooking",
  ...Object.keys(styles),
  "Vitality",
];
export const maxHP = (s) => 9 + rank(s.xp.Vitality);
export const count = (s, id) =>
  s.bag.reduce((n, v) => n + (v?.id === id ? v.qty : 0), 0);
export const used = (s) => s.bag.filter(Boolean).length;
const valid = (n) => Number.isSafeInteger(n) && n > 0 && n <= 1e8;
export function createLife() {
  const bag = Array(capacity).fill(null);
  bag[0] = { id: "line", qty: 1 };
  bag[1] = { id: "torch", qty: 1 };
  return {
    equipment: { weapon: null, offhand: null },
    hp: 10,
    bank: {},
    style: "Attack",
    curveVersion,
    preferences: {},
    sharedCursor: 0,
    vitalityRemainder: 0,
    issued: false,
    bag,
    xp: Object.fromEntries(skills.map((k) => [k, 0])),
    fed: 0,
    pending: 0,
    paid: false,
    casts: 0,
    tick: 0,
    ground: [],
    breakfast: "new",
    credit: false,
    shrine: false,
  };
}
const stages = [
  "new",
  "errand",
  "story",
  "bowl",
  "watch",
  "refund",
  "jar",
  "hired",
  "regulars",
];
export function readLife(raw) {
  const s = createLife();
  if (!raw || !Array.isArray(raw.bag) || raw.bag.length !== capacity) return s;
  const good = (v) =>
    Object.hasOwn(items, v?.id) &&
    valid(v.qty) &&
    (items[v.id].stack || v.qty === 1);
  s.bank = readVault(raw.bank, items);
  s.bag = raw.bag.map((v) => (good(v) ? { id: v.id, qty: v.qty } : null));
  for (const key of ["fed", "pending", "casts", "tick"])
    if (valid(raw[key])) s[key] = raw[key];
  for (const key of ["credit", "paid", "shrine"]) s[key] = raw[key] === true;
  for (const key of skills)
    if (valid(raw.xp?.[key]))
      s.xp[key] = restoreXP(raw.xp[key], raw.curveVersion);
  if (stages.includes(raw.breakfast)) s.breakfast = raw.breakfast;
  if (Array.isArray(raw.ground))
    s.ground = raw.ground
      .filter(
        (v) =>
          good(v) &&
          Array.isArray(v.point) &&
          v.point.length === 2 &&
          v.point.every(Number.isFinite),
      )
      .slice(0, capacity);
  s.issued = raw.issued === true;
  for (const w of Object.values(weapons)) {
    const saved = raw.preferences?.[w.family];
    if (typeof saved === "string" && Object.hasOwn(w.moves, saved))
      s.preferences[w.family] = saved;
  }
  if (valid(raw.sharedCursor)) s.sharedCursor = raw.sharedCursor % 3;
  s.style = typeof raw.style === "string" ? raw.style : "Attack";
  s.hp = valid(raw.hp) ? Math.min(raw.hp, maxHP(s)) : maxHP(s);
  s.vitalityRemainder = valid(raw.vitalityRemainder)
    ? raw.vitalityRemainder % 3
    : 0;
  const weapon = raw.equipment?.weapon;
  if (good(weapon) && items[weapon.id].slot === "weapon")
    s.equipment.weapon = { id: weapon.id, qty: 1 };
  const hand = raw.equipment?.offhand;
  if (
    good(hand) &&
    items[hand.id].slot === "offhand" &&
    wielded(s).hands !== 2 &&
    (hand.id !== "shield" || wielded(s).hands === 1)
  )
    s.equipment.offhand = { id: hand.id, qty: 1 };
  recallStyle(s);
  // One gift for pre-equipment saves, even with every bag slot full.
  if (
    !raw.equipment &&
    !count(s, "torch") &&
    !s.ground.some((v) => v.id === "torch")
  ) {
    const index = s.bag.indexOf(null);
    const torch = { id: "torch", qty: 1 };
    if (index < 0) s.equipment.offhand = torch;
    else s.bag[index] = torch;
  }
  return s;
}
// Work on a small copy. Capacity is checked after inputs are consumed, so the
// last slot can change hands in an exchange. No partial purchases or lost fees.
function exchange(s, cost = {}, gain = {}) {
  const bag = s.bag.map((v) => v && { ...v });
  for (const [id, n] of Object.entries(cost)) {
    let need = n;
    for (let i = 0; i < bag.length && need; i++) {
      if (bag[i]?.id !== id) continue;
      const take = Math.min(need, bag[i].qty);
      need -= take;
      if (!(bag[i].qty -= take)) bag[i] = null;
    }
    if (need) return "You need " + n + " " + items[id].name.toLowerCase() + ".";
  }
  for (const [id, n] of Object.entries(gain)) {
    let left = n;
    if (!left) continue;
    const stack = items[id].stack;
    const slot = stack && bag.find((v) => v?.id === id);
    if (slot) {
      if (!valid(slot.qty + left)) return "That stack is full.";
      slot.qty += left;
      continue;
    }
    while (left > 0) {
      const index = bag.indexOf(null);
      if (index < 0) return "Bag full. Sell or drop something to make room.";
      const qty = stack ? left : 1;
      bag[index] = { id, qty };
      left -= qty;
    }
  }
  s.bag = bag;
}
export function settle(s, fee = 0) {
  if (fee && !s.paid) {
    s.pending += fee;
    s.paid = true;
  }
  if (s.pending && !exchange(s, {}, { coin: s.pending })) s.pending = 0;
}
export function quote(s, shop, id, selling) {
  const m = merchants[shop];
  const price = (selling ? m?.buys : m?.stock)?.[id];
  if (!Number.isFinite(price)) return null;
  if (selling && shop === "fish" && id === "fish" && s.credit) return price + 1;
  return price;
}
const spots = Object.keys(waters);
export const shoal = (t) => spots[Math.floor(t / 50) % spots.length];
// The world selects the station. Commands name a task, never a bonus or result.
const activities = {
  catch: {
    skill: "Fishing",
    rules: waters,
    output: (rule) => rule.catch,
    result: "caught",
    reward: fishingReward,
    missingTool: (rule) =>
      "Get a " + items[rule.gear[0]].name.toLowerCase() + " at the fish stall.",
    full: "Bag full. Sell your catch at the fish stall.",
  },
  cook: {
    skill: "Cooking",
    rules: recipes,
    result: "cooked",
    failure: "ash",
    defaultStation: "hearth",
    stations: { hearth: { points: 0 } },
  },
};

export function workPlan(s, type, id, station) {
  const activity = Object.hasOwn(activities, type) && activities[type];
  if (!activity || !Object.hasOwn(activity.rules, id))
    return { error: "Unknown task." };
  const { skill, rules, stations, defaultStation } = activity;
  const site = station ?? defaultStation;
  if (site != null && (!stations || !Object.hasOwn(stations, site)))
    return { error: "You can’t do that here." };
  const rule = rules[id];
  const tool = rule.gear?.findLast((key) => count(s, key));
  const check = skillCheck(
    rule,
    rank(s.xp[skill]),
    items[tool]?.work?.[skill],
    stations?.[site],
  );
  let error;
  if (!check.unlocked)
    error = "Requires " + skill + " level " + rule.level + ".";
  else if (rule.gear && !tool) error = activity.missingTool(rule);
  else {
    for (const [key, n] of Object.entries(rule.cost ?? {})) {
      if (count(s, key) < n) {
        error = "Missing " + items[key].name.toLowerCase() + ".";
        break;
      }
    }
    if (!error && activity.full && used(s) === capacity) error = activity.full;
  }
  return { ...check, skill, tool, error };
}

function taskPlan(s, spot, dish) {
  return spot ? workPlan(s, "catch", spot) : workPlan(s, "cook", dish);
}
export const gear = (s, spot) => workPlan(s, "catch", spot).tool;
export const requirement = (s, spot, dish) => taskPlan(s, spot, dish).error;
export const duration = (s, spot, dish) => taskPlan(s, spot, dish).ticks;

function fishingReward(s, id, w) {
  const feeding = shoal(s.tick) === id;
  s.casts++;
  const pearl = feeding && s.casts % 7 === 0;
  const bonus = feeding && !exchange(s, {}, { [pearl ? "pearl" : w.catch]: 1 });
  const xp = w.xp + (feeding ? w.xp / 2 : 0) + (s.fed ? w.xp / 4 : 0);
  if (s.fed) s.fed--;
  return {
    xp,
    quantity: bonus && !pearl ? 2 : 1,
    pearl: !!(bonus && pearl),
  };
}

function attempt(s, { type, id, station }, rng) {
  const plan = workPlan(s, type, id, station);
  if (plan.error) return { error: plan.error };
  const activity = activities[type];
  const rule = activity.rules[id];
  const success = succeeds(plan, rng());
  const output = success ? (activity.output?.(rule) ?? id) : activity.failure;
  const error = exchange(s, rule.cost, output ? { [output]: 1 } : {});
  if (error) return { error };
  if (!success) return { failed: true, residue: output };
  const reward = activity.reward?.(s, id, rule) ?? {};
  return {
    [activity.result]: output,
    ...reward,
    ...gainXP(s, activity.skill, reward.xp ?? rule.xp),
  };
}

export function gainXP(s, skill, n) {
  const before = rank(s.xp[skill]);
  n = Math.min(n, maxXP - s.xp[skill]);
  s.xp[skill] += n;
  const level = rank(s.xp[skill]);
  return { skill, xp: n, level, up: before < level };
}
// A command either returns an error without modifying state or commits once.
// World proximity is checked by the session before work begins.
export function act(s, c, rng = Math.random) {
  const { type, id, shop, index } = c;
  if (Object.hasOwn(activities, type)) return attempt(s, c, rng);
  const slot = Number.isInteger(index) ? s.bag[index] : null;
  switch (type) {
    case "bank": {
      const error = transfer(s, c, items, exchange);
      if (error) return { error };
      settle(s);
      return {};
    }
    case "buy":
    case "sell": {
      const selling = type === "sell",
        qty = c.qty ?? 1;
      const p = quote(s, shop, id, selling);
      if (p === null || !valid(qty) || qty > 10000)
        return { error: "That trade isn’t available." };
      if (
        !selling &&
        ["rod", "net", "line"].includes(id) &&
        (qty > 1 || count(s, id))
      )
        return { error: "You already have that tool." };
      if (!selling && s.bank[id]?.qty && ["rod", "net", "line"].includes(id))
        return { error: "That tool is in your bank." };
      const goods = { [id]: qty },
        coins = { coin: p * qty };
      const error = exchange(
        s,
        selling ? goods : coins,
        selling ? coins : goods,
      );
      if (error) return { error };
      settle(s);
      return {
        text:
          (selling ? "Sold " : "Bought ") +
          qty +
          " × " +
          items[id].name +
          " · " +
          (selling ? "+" : "−") +
          qty * p +
          " obols",
      };
    }
    case "kit": {
      if (s.issued) return { error: "You already have the practice set." };
      const error = exchange(
        s,
        {},
        Object.fromEntries(kit.map((id) => [id, 1])),
      );
      if (error) return { error: "Free four bag slots for the practice set." };
      s.issued = true;
      return {};
    }
    case "stance":
      return selectStyle(s, id);
    case "equip":
    case "unequip": {
      if (type === "unequip" && !id) return { error: "That isn’t equipped." };
      if (type === "equip" && !slot) return { error: "Choose an item." };
      const error = equip(s, index, type === "unequip" ? id : null);
      if (error) return { error };
      settle(s);
      return {};
    }
    case "move": {
      if (!slot || !Number.isInteger(c.to) || c.to < 0 || c.to >= capacity)
        return { error: "Choose another slot." };
      [s.bag[index], s.bag[c.to]] = [s.bag[c.to], slot];
      return {};
    }
    case "drop": {
      if (
        !slot ||
        !Array.isArray(c.point) ||
        c.point.length !== 2 ||
        !c.point.every(Number.isFinite) ||
        s.ground.length >= capacity
      )
        return { error: "Pick something up first." };
      s.ground.push({ ...slot, point: c.point.slice() });
      s.bag[index] = null;
      settle(s);
      return { text: "Dropped " + items[slot.id].name + "." };
    }
    case "pickup": {
      const v = s.ground[index];
      if (!v || !Number.isInteger(index))
        return { error: "That’s no longer there." };
      const error = exchange(s, {}, { [v.id]: v.qty });
      if (error) return { error };
      s.ground.splice(index, 1);
      return { text: "Picked up " + items[v.id].name + "." };
    }
    case "eat": {
      const food = items[slot?.id]?.food;
      if (!food) return { error: "That isn’t a meal." };
      s.bag[index] = null;
      const healed = Math.min(maxHP(s) - s.hp, food);
      s.hp += healed;
      s.fed += food;
      settle(s);
      if (healed) return { text: "You recover " + healed + " health." };
      return { text: "+25% Fishing XP for the next " + s.fed + " catches." };
    }
    case "breakfast": {
      const links = {
        new: { take: "errand" },
        errand: { hear: "story", pool: "bowl", return: "refund" },
        story: { pool: "bowl", return: "refund", hire: "watch" },
        bowl: { feed: "jar" },
        watch: { feed: "hired" },
        refund: { return: "regulars" },
      };
      const next = links[s.breakfast]?.[c.choice];
      if (typeof next !== "string")
        return { error: "That errand has changed." };
      if (c.choice === "feed" && !c.stall) {
        const error = exchange(s, { fish: 1 });
        if (error) return { error };
      }
      s.breakfast = next;
      if (["jar", "hired", "regulars"].includes(next)) {
        s.credit = true;
        const held = !!exchange(s, {}, { grilled: 1 });
        if (held) s.pending += 4;
        settle(s);
        return {
          text:
            "Thaleia now pays 3 obols per sardine. " +
            (held
              ? "4 obols held for a free slot."
              : "She wrapped up a grilled sardine for you."),
        };
      }
      return {};
    }
    default:
      return { error: "Unknown action." };
  }
}
