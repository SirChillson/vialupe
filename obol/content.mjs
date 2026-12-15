export const skills = {
  Melee: ["blade", "Strike in close quarters. Strong against ranged."],
  Ranged: ["bow", "A bow can reach five tiles. Strong against magic."],
  Magic: ["wand", "Use a wand at range. Strong against melee."],
  Piety: ["star", "Block hits or bless wine. Each level adds 4 Favor."],
  Fishing: ["fish", "Fish with Lyra on the west pier. Cook at the tavern fire."],
  Viticulture: ["grapes", "Harvest the south vineyard. At level 3 you pick two bunches."],
  Vintning: ["wine", "Press grapes, then bless wine at the shrine."],
  Mining: ["pick", "Mine both ores in the southeast and visit the forge."],
  Racketeering: ["bag", "Lift cargo from the customs barge."],
};
export const gods = {
  Athena: { rival: "Ares", style: "Melee", prayer: "Aegis", buff: "Magic +50%", icon: "shield" },
  Artemis: {
    rival: "Dionysus",
    style: "Ranged",
    prayer: "Moon veil",
    buff: "Ranged +50%",
    icon: "bow",
  },
  Ares: { rival: "Athena", style: "Magic", prayer: "Iron will", buff: "Melee +50%", icon: "blade" },
  Dionysus: { rival: "Artemis", prayer: "Revelry", buff: "Heal 2 every 4 ticks", icon: "grapes" },
};
export const items = {};
function item(id, name, price, desc, extra = {}) {
  items[id] = { name, price, desc, icon: id, ...extra };
}
item("coin", "Obols", 1, "Keep a coin for the ferryman.", { stack: true });
item("knife", "Bent bronze knife", 4, "Melee • +2", { slot: "hand", style: "Melee", power: 2 });
item("blade", "Bronze gladius", 46, "Melee • +6", { slot: "hand", style: "Melee", power: 6 });
item("pike", "Olympian pike", 85, "Melee • +9 • two hands • charged strike", {
  slot: "hand",
  style: "Melee",
  power: 9,
  two: true,
});
item("bow", "Cypress bow", 19, "Ranged • +4 • two hands • charged shot", {
  slot: "hand",
  style: "Ranged",
  power: 4,
  two: true,
});
item("wand", "Ember wand", 24, "Magic • +4 • Athena’s art", {
  slot: "hand",
  style: "Magic",
  power: 4,
});
item("tunic", "Itchy wool tunic", 3, "Smells faintly of shipwreck.", { slot: "body" });
item("armor", "Bronze cuirass", 52, "Reduces incoming damage by 2.", { slot: "body", def: 2 });
item("shield", "Sun shield", 18, "Reduces incoming damage by 1.", { slot: "off", def: 1 });
item("owl", "Brass owl", 49, "Halves prayer drain.", { slot: "off" });
item("skin", "Divine wineskin", 49, "Wine lasts 20% longer.", { slot: "off" });
item("net", "Retiarius net", 14, "Bind a foe for 3 ticks with Special.", { slot: "off" });
item("fig", "Fresh fig", 3, "Heals 7 HP • 1 tick delay", { heal: 7, delay: 1 });
item("bread", "Olive loaf", 5, "Heals 12 HP • 2 ticks delay", { heal: 12, delay: 2 });
item("roast", "Roast boar", 12, "Heals 26 HP • 4 ticks delay", { heal: 26, delay: 4 });
item("fish", "Sardine", 4, "Cook at Nysa’s fire.");
item("meal", "Grilled sardine", 8, "Heals 15 HP • 2 ticks delay", {
  heal: 15,
  delay: 2,
  icon: "fish",
});
item("meat", "Boar haunch", 7, "Roast at Nysa’s fire.", { icon: "roast" });
item("grapes", "Black grapes", 4, "Press two bunches into wine.");
item("wine", "Table wine", 9, "Bless at the shrine or bribe an official.");
item("incense", "Sacred incense", 5, "Burn at the shrine with table wine.");
item("water", "Vinegar water", 4, "Clears wine and divine lockout.");
item("vintage", "Seized vintage", 19, "An excellent year for evidence.", { icon: "wine" });
item("copper", "Copper ore", 6, "Combine with tin at the forge.");
item("tin", "Tin ore", 6, "Combine with copper at the forge.");
item("pick", "Bronze pick", 7, "Carry to mine ore.");
item("scale", "Croc scale", 13, "A collector at the market buys these.", { icon: "shield" });
for (let [id, g] of Object.entries(gods))
  item(id, id + "’s vintage", 18, g.buff + " • locks " + g.rival + " for 60s", {
    icon: "wine",
    god: id,
  });
export const mobs = {
  boar: { hp: 19, style: "Melee", hit: 4, speed: 5, level: 3, loot: { meat: 1, coin: 4 } },
  bandit: { hp: 31, style: "Ranged", hit: 6, speed: 4, level: 6, loot: { coin: 10, incense: 1 } },
  croc: { hp: 43, style: "Melee", hit: 9, speed: 5, level: 9, loot: { scale: 1, coin: 12 } },
  cultist: { hp: 40, style: "Magic", hit: 8, speed: 4, level: 8, loot: { incense: 1, coin: 15 } },
  boss: {
    hp: 138,
    style: "Melee",
    hit: 13,
    speed: 5,
    level: 24,
    loot: { pike: 1, coin: 65 },
    phases: ["Melee", "Melee", "Magic", "Magic"],
    heavyEvery: 3,
  },
};
export const recipes = {
  press: [
    ["wine", { grapes: 2 }, "Vintning", 32],
    ["water", { grapes: 1 }, "Vintning", 16],
  ],
  cook: [
    ["meal", { fish: 1 }, "Fishing", 16],
    ["roast", { meat: 1 }, "Viticulture", 16],
  ],
  forge: [
    ["blade", { copper: 1, tin: 1 }, "Mining", 30],
    ["armor", { copper: 2, tin: 2 }, "Mining", 60],
    ["pike", { copper: 3, tin: 3 }, "Mining", 80],
  ],
};
export const wares = {
  merchant: [
    "pick",
    "bow",
    "wand",
    "blade",
    "pike",
    "armor",
    "shield",
    "net",
    "incense",
    "water",
    "wine",
    "Ares",
    "Athena",
    "Artemis",
    "Dionysus",
  ],
  tavern: ["fig", "bread", "roast", "water", "wine"],
};
export const tasks = {
  harvest: ["Viticulture", "grapes", 18, 3],
  mine: ["Mining", null, 24, 4],
  fish: ["Fishing", "fish", 23, 4],
  steal: ["Racketeering", "vintage", 32, 6],
};
// Quest steps are transactions. Prerequisites are evaluated again when claimed.
export const quests = {
  customs: {
    name: "A Shore Thing",
    steps: {
      start: {
        target: "cassius",
        hint: "Speak to Cassius at the docks.",
        text: "Survived the wreck? Splendid. That makes you taxable. Sign here and I’ll waive the drowning fee.",
        choices: [
          {
            label: "Sign the register",
            next: "done",
            start: "festival",
            reward: { incense: 1 },
            reply: "Welcome to Portus Debitum. Now, a delicate matter of public thirst…",
          },
        ],
      },
    },
  },
  festival: {
    name: "In Vino Veritas",
    steps: {
      start: {
        target: "cassius",
        hint: "Hear Cassius out.",
        text: "I borrowed a little wine from the festival. Replaced it with water. The horses I bet on are still running. Dionysus wants our wells turned to vinegar by sundown.",
        choices: [
          {
            label: "Steal the good stuff",
            detail: "Raid the customs barge for Dionysus.",
            next: "theft",
          },
          {
            label: "Report Cassius",
            detail: "Help Athena’s inspector expose the ring.",
            next: "audit",
          },
          {
            label: "Pass off a fake",
            detail: "Press your own wine. Bribe both sides.",
            next: "fake",
          },
        ],
      },
      theft: {
        target: "docks",
        hint: "Raid the barge on the west pier.",
        need: { vintage: 1 },
        turn: "cassius",
        text: "A vintage with an official seal! We’ll use the bottled evidence as an offering. An elegant solution, unless you’re evidence.",
        choices: [
          {
            label: "Swap the amphorae",
            next: "done",
            reward: { skin: 1, coin: 20 },
            rep: { Dionysus: 15, Athena: -8 },
            flag: "tavern",
            reply: "Nysa offers you half-price drinks. Athena is taking notes.",
          },
        ],
      },
      audit: {
        target: "inspector",
        hint: "Tell Thalia on the east pier.",
        text: "You’re the first witness he hasn’t tried to water down. His supplier is under the bathhouse. Silence the smuggler. Figuratively, if practical.",
        choices: [{ label: "Help with the sting", next: "sting", hunt: "cultist" }],
      },
      sting: {
        target: "smuggler",
        hint: "Defeat the cultist in the cistern.",
        kill: "cultist",
        turn: "inspector",
        text: "Perfect. I’ll file this under voluntary compliance. The library is open to you.",
        choices: [
          {
            label: "Submit the evidence",
            next: "done",
            reward: { owl: 1, coin: 20 },
            rep: { Athena: 15, Dionysus: -8 },
            flag: "library",
            reply: "Your library privileges double Piety experience.",
          },
        ],
      },
      fake: {
        target: "vine0",
        hint: "Harvest grapes south of town.",
        need: { wine: 1, coin: 5 },
        turn: "cassius",
        text: "One dusty bottle, two accommodating officials. Five obols should cover the integrity of both.",
        choices: [
          {
            label: "Pay 5 and pocket the rest",
            next: "done",
            reward: { coin: 70 },
            flag: "favor",
            reply: "Cassius owes you a favor. He’s written it down in someone else’s name.",
          },
        ],
      },
    },
  },
  catch: {
    name: "Net Loss",
    steps: {
      start: {
        target: "lyra",
        hint: "Find Lyra on the west pier.",
        text: "My nets came back full of sandals. Two sardines would make a welcome change. You can fish right here.",
        choices: [{ label: "Take the job", next: "bring" }],
      },
      bring: {
        target: "lyra",
        hint: "Catch two sardines with Lyra.",
        need: { fish: 2 },
        turn: "lyra",
        text: "That’s dinner sorted. Here’s my spare net. Mind the toes.",
        choices: [
          {
            label: "Hand over 2 sardines",
            next: "done",
            reward: { net: 1, coin: 14 },
            rep: { Artemis: 6, Dionysus: -2 },
          },
        ],
      },
    },
  },
  debt: {
    name: "Death & Taxes",
    steps: {
      start: {
        target: "guard",
        hint: "Talk to the Harbor Guard.",
        text: "Tiberius has been collecting back taxes from the dead. He’s three centuries in arrears himself. Dodge the gold tiles and match your prayer to his strike.",
        choices: [{ label: "Serve the final notice", next: "boss", hunt: "boss" }],
      },
      boss: {
        target: "boss",
        hint: "Defeat Tiberius in the cistern.",
        kill: "boss",
        turn: "guard",
        text: "You have my gratitude. And, legally speaking, his salary.",
        choices: [
          {
            label: "Collect the bounty",
            next: "done",
            reward: { coin: 120, armor: 1 },
            rep: { Ares: 15, Athena: -4 },
          },
        ],
      },
    },
  },
};
export const gossip = {
  cassius: "I’m keeping my head above water. The wine, too.",
  inspector: "Magistrates come and go. Paperwork is eternal.",
  guard: "The bathhouse is south. Watch your footing below.",
  chloe: "Pick what you like. The press takes two bunches. The priest takes everything else.",
};

// Three independent order queues. Every completed order advances just its patron.
export const orders = [
  {
    name: "The night kitchen",
    goods: [{ meal: 2 }, { meat: 2, fig: 1 }, { meal: 3, grapes: 2 }],
    skill: "Fishing",
    patron: "Artemis",
  },
  {
    name: "Bathhouse repairs",
    goods: [{ tin: 2, copper: 2 }, { scale: 2 }, { blade: 1, scale: 1 }],
    skill: "Mining",
    patron: "Athena",
  },
  {
    name: "The private cellar",
    goods: [{ vintage: 2 }, { wine: 3 }, { Dionysus: 2 }],
    skill: "Vintning",
    patron: "Dionysus",
  },
];
export function order(state, i) {
  const def = orders[i],
    count = state.orders?.[i] || 0;
  const cost = def.goods[count % def.goods.length];
  const payout = Object.entries(cost).reduce((a, [k, n]) => a + n * items[k].price, 0);
  return { ...def, cost, count, reward: { coin: payout + 5 + Math.min(count, 10) } };
}
