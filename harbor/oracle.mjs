// The First Thing You Hear. Pure quest state. World interaction is confirmed by
// travel before a session opens. No animation callbacks award money or choose a line.
export const title = "The First Thing You Hear";
export const cords = [3, 7, 14, 12]; // each toggles its immediate neighbours too
// A set bit means a loose bell. Each opening needs three distinct cords,
// including at least one that belongs to a bell already sitting still.
const arrangements = [0b0101, 0b1000, 0b1010, 0b0001];
export function fresh(layout = 0) {
  return { stage: "offer", layout, bells: arrangements[layout], pulls: 0 };
}
export function replay(s) {
  return fresh((s.layout + 1) % arrangements.length);
}
export const endings = {
  sale: {
    bion: "There’s a chair free by the stove. The one by the door’s taken.",
    nikos:
      "I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",
    fee: 5,
    role: "Wine seller",
    text: "Petrel sold. Bion has his bar. Nikos works the skiff.",
  },
  grain: {
    fee: 0,
    bion: "If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",
    nikos:
      "He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",
    role: "Hiring clerk",
    text: "Nikos found Bion lighter work. Petrel stayed in the family.",
  },
  hands: {
    fee: 0,
    bion: "The lad asked for a share of the catch. Good sign. He’s seen us fish.",
    nikos:
      "I still wake up early to help him with the jars. By the time I get there he’s sitting on one, eating his breakfast.",
    role: "Fisherman",
    text: "The brothers hired a lad to do the lifting. They kept Petrel.",
  },
  signed: {
    bion: "Try the olives. Nikos brings me a jar every week. I’m starting to think he’s buying them back off the customers.",
    nikos:
      "If Damaris writes, tell her I’ve put three aside already. Four if my brother ever pays for those olives.",
    fee: 2,
    role: "Wine seller",
    text: "You witnessed the lease. Nikos kept Petrel and pledged his skiff.",
  },
  baths: {
    fee: 0,
    bion: "I went to look at that counter by the baths. I’d have to sell towels as well. I can sell towels.",
    nikos:
      "Doros has offered to be our witness. I’ve told him which day. I’ve told his mother which day, too.",
    role: "Quay porter",
    text: "The lease went to someone else. The brothers are looking by the baths.",
  },
};
const phases = {
  offer: ["Bion", "Speak to Bion"],
  bells: ["arch", "Quiet the bells at the shrine"],
  ready: ["arch", "Wave to Bion at the arch"],
  public: ["Nikos", "Answer Nikos at the arch"],
  figs: ["Nikos", "Hear what Nikos heard"],
  lease: ["Damaris", "Meet Nikos at the wine bar"],
};
export function objective(s) {
  if (endings[s.stage])
    return ["Bion", s.visited ? "Quest complete" : "Find Bion the next day"];
  return phases[s.stage];
}
export function restore(raw) {
  const layout = raw?.layout;
  const s = fresh(
    Number.isInteger(layout) && arrangements[layout] ? layout : 0,
  );
  if (
    !raw ||
    ![...Object.keys(phases), ...Object.keys(endings)].includes(raw.stage)
  )
    return s;
  s.stage = raw.stage;
  if (
    s.stage === "bells" &&
    Number.isInteger(raw.bells) &&
    raw.bells > 0 &&
    raw.bells <= 15
  ) {
    s.pulls = Number.isSafeInteger(raw.pulls) && raw.pulls > 0 ? raw.pulls : 0;
    // Upgrade the old all-ringing start only before the first pull.
    if (raw.bells !== 15 || s.pulls > 0) s.bells = raw.bells;
  } else if (s.stage !== "offer" && s.stage !== "bells") s.bells = 0;
  if (endings[s.stage] && raw.visited === true) s.visited = true;
  return s;
}
export function hint(bells) {
  // Find a shortest solution from the player's actual arrangement.
  let best;
  for (let mask = 1; mask <= 15; mask++) {
    let b = bells,
      path = [];
    cords.forEach((toggle, i) => {
      if (mask & (1 << i)) {
        b ^= toggle;
        path.push(i);
      }
    });
    if (!b && (!best || path.length < best.length)) best = path;
  }
  return best;
}
const transitions = {
  offer: { accept: "bells" },
  ready: { sell: "sale", expose: "public", listen: "figs" },
  public: { tell: "grain", private: "hands" },
  figs: { follow: "lease", decline: "baths" },
  lease: { witness: "signed", decline: "baths" },
};
export function checkLease({ balance, pledge }) {
  if (balance !== 10)
    return "Nikos taps the stack. “There’s twenty there already. She only wants thirty in all.”";
  if (pledge !== "skiff")
    return "“Petrel’s how I’ll pay her back. It’s the little skiff she can take if I don’t.”";
  return null;
}
export function resolve(s, action, terms) {
  if (action === "witness" && (!terms || checkLease(terms))) return s;
  if (s.stage === "bells" && Number.isInteger(action) && cords[action]) {
    const bells = s.bells ^ cords[action];
    return {
      ...s,
      stage: bells ? "bells" : "ready",
      bells,
      pulls: s.pulls + 1,
    };
  }
  if (endings[s.stage] && action === "finish" && !s.visited)
    return { ...s, visited: true };
  const stage = transitions[s.stage]?.[action];
  if (typeof stage !== "string") return s;
  return { ...s, stage };
}

// Authors can combine narration, dialogue and explicit actions. Speech replies
// are performed by the player's avatar. An action never becomes spoken text.
const line = (who, text, mood) => ({ who, text, mood });
const b = (t, m) => line("Bion", t, m),
  n = (t, m) => line("Nikos", t, m),
  d = (t, m) => line("Damaris", t, m);
const you = (t, m) => line("you", t, m),
  beat = (t, who, mood) => ({ who, text: t, silent: true, mood });
const say = (label, to, mood) => ({ label, to, mood }),
  act = (label, to, event) => ({ label, to, event, silent: true });
const scene = (lines, ...choices) => ({ lines, choices });
const leave = act("Walk away.", "walk");
const exit = act("Leave.");
const askHand = say("What do you need the money for?", "hand");
const buy = say("Could Nikos buy your half?", "short");
const end = act("Back to the harbor.", null, "finish");
const refuse = act("Leave without signing.", "lost", "decline");
export const scenes = {
  offer: scene(
    [b("How loud can you shout?", "wary")],
    say("HOW MUCH?", "loud", "shout"),
    say("What do you need shouted?", "job"),
    act("Pull your sleeve free.", "walk"),
  ),
  loud: scene(
    [
      beat("A dockhand drops a crate. Bion gives him a little wave.", "Bion", "startled"),
      b("Lovely. That’s about right.", "smile"),
      b("Five obols. Keep it down for a bit.", "quiet"),
    ],
    say("What’s the job?", "job"),
    leave,
  ),
  walk: scene(
    [
      beat(
        "Bion steps aside. A moment later you hear him trying his luck with someone else.",
        "Bion",
      ),
      b("How loud can you shout?"),
      line("Ione", "You know damn well how loud I can shout, Bion.", "dry"),
    ],
    exit,
  ),
  job: scene(
    [
      b("My brother Nikos is up at the shrine of Hermes. He’s asking the god a question.", "wary"),
      b(
        "When he walks through the bell arch and takes his fingers out of his ears, shout “Sell it!”",
      ),
      b("Five obols if you do it."),
    ],
    say("Why’s he got his fingers in his ears?", "hermes"),
    say("Sell what?", "boat"),
    leave,
  ),
  hermes: scene(
    [
      b(
        "You whisper a question to Hermes, stop up your ears and walk out of the market.",
      ),
      b("First thing you hear outside, that’s his answer."),
      you("And you want it to be me."),
      b("Well, he’d know my voice.", "dry"),
    ],
    say("What’s he thinking of selling?", "terms"),
    leave,
  ),
  terms: scene(
    [
      b(
        "Our fishing boat, Petrel. Half his, half mine. We’ve got a buyer offering sixty obols. I want my thirty.",
      ),
      you("What will he do for work?"),
      b(
        "He’s still got his little skiff. Says there’s no money in ferrying people across the bay.",
      ),
    ],
    askHand,
    leave,
  ),
  boat: scene(
    [
      b(
        "Our fishing boat, Petrel. We own half each. There’s a man offering sixty obols for her.",
      ),
      b(
        "I want my thirty. Nikos says he can’t make a living ferrying people in his little skiff.",
      ),
      b("So he’s gone to ask Hermes."),
      you("And if I shout, he’ll take that for an answer?"),
      b(
        "That’s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.",
      ),
    ],
    askHand,
    say("Why don’t you shout it?", "voice"),
    leave,
  ),
  voice: scene(
    [
      b(
        "We shared a bed till I was fourteen. I can’t so much as fart in the next room without him knowing it’s me.",
        "dry",
      ),
    ],
    askHand,
    leave,
  ),
  hand: scene(
    [
      beat(
        "Bion rests his right hand on the wall. With his left he straightens two of the fingers.",
        "Bion",
      ),
      b("Dropped a jar of oil yesterday. That’s the third.", "down"),
      b(
        "The woman who runs the wine bar’s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.",
      ),
    ],
    buy,
    say("Does he know about your hand?", "oil"),
    leave,
  ),
  oil: scene(
    [
      b("He knows about the oil."),
      you("What did you tell him?"),
      b("That I’d been drinking.", "down"),
      you("And that’s better?"),
      b("I can tell him I’ve stopped drinking.", "quiet"),
    ],
    buy,
    leave,
  ),
  short: scene(
    [
      b(
        "He’s got twenty. My half’s worth thirty. I asked the landlady if she’d wait for the other ten.",
      ),
      b(
        "She’s off to live with her son in Rhodes. She wants the lot before she goes.",
      ),
      you("Where’s my five coming from, then?"),
      beat("Bion counts five obols into his palm.", "Bion"),
      b("There goes the wine for opening night.", "dry"),
      beat("Four faint notes carry across the water from the town.", "Bion"),
      b(
        "Oh, hell. Last time those went off he took it to mean he should join the navy.",
      ),
      b(
        "Head inland to the dolphin fountain. Follow the blue banners north. I’ll meet you at the arch.",
      ),
      b("Tie up the bells before he comes through. Give me a wave when it’s quiet."),
    ],
    act("Take the job. Quiet the bells.", null, "accept"),
    leave,
  ),
  waiting: scene(
    [
      b("Blue banners, north of the dolphin fountain. Give me a wave when you’ve quieted the bells."),
      b(
        "Five obols to shout “Sell it!” as soon as his hands come down.",
        "quiet",
      ),
    ],
    exit,
  ),
  question: scene(
    [
      n(
        "Give me a minute. I’m trying to work out how to ask a god a question without telling him what to say.",
        "down",
      ),
    ],
    exit,
  ),
  answer: scene(
    [
      beat(
        "A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.",
        "Nikos",
        "curious",
      ),
    ],
    { ...say("Sell it!", "sold", "shout"), event: "sell" },
    {
      ...say("Bion offered me five obols to shout “Sell it!”", "public"),
      event: "expose",
    },
    act("Keep quiet and listen.", "figs", "listen"),
  ),
  sold: scene(
    [
      beat(
        "Your voice echoes off the houses. Nikos looks up at the sky.",
        "Nikos",
      ),
      n("All right, then.", "down"),
      beat(
        "Nikos goes to shake hands with the buyer. Bion slips you five warm coins.",
        "Bion",
      ),
      b("Come by the wine bar tomorrow. I’ll put out some olives.", "smile"),
    ],
    act("Let the evening pass."),
  ),
  public: scene(
    [
      n("Five? I’ve been buying your bloody drinks all week.", "stern"),
      b("Can we do this somewhere else?", "wary"),
      n("No, I think we’ve got a pretty good crowd.", "dry"),
      beat("Bion walks off. Nikos watches him go.", "Nikos"),
    ],
    { ...say("He’s having trouble with his hand.", "told"), event: "tell" },
    {
      ...say("Go after him. He ought to tell you himself.", "alone"),
      event: "private",
    },
  ),
  told: scene(
    [
      n("His hand?"),
      you("He’s losing his grip. He wants to take over the wine bar."),
      beat(
        "Nikos looks at the oil stain down the front of Bion’s tunic.",
        "Nikos",
      ),
      n("Oh, shit. I made him pay for that jar.", "down"),
    ],
    act("Let him catch up with Bion."),
  ),
  alone: scene(
    [
      beat(
        "Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.",
        "Nikos",
      ),
    ],
    act("Let the evening pass."),
  ),
  figs: scene(
    [
      line(
        "Ione",
        "Take them, love. Your mother can pay me when she’s got it.",
        "smile",
      ),
      beat("The boy takes the figs. Nikos watches him run off.", "Nikos"),
      n("Did you hear that?"),
      you("I did."),
      n(
        "Come with me to the wine bar. I want the landlady to hear that word for word.",
      ),
    ],
    act("Meet him at the wine bar.", null, "follow"),
    act("Repeat the words and go.", "lost", "decline"),
  ),
  lease: scene(
    [
      beat("Nikos sets twenty obols on the counter.", "Nikos"),
      n(
        "I’m buying Bion’s half of our fishing boat. Here’s twenty towards his lease. I’ll owe you ten.",
      ),
      d("I’ve already told him. Thirty up front.", "dry"),
      n("I asked Hermes. Go on, tell her what he said."),
    ],
    say(
      "Take them, love. Your mother can pay me when she’s got it.",
      "termsOfLease",
    ),
  ),
  termsOfLease: scene(
    [
      d(
        "That’s very generous of my mother. She’s been dead nine years.",
        "dry",
      ),
      n("Look, if I don’t pay by spring, you can have my skiff."),
      beat("She runs her thumb down the little stack of coins.", "Damaris"),
      d("The little one tied up at the pier?"),
      n("That’s the one."),
      d("All right. I’ll give your friend here two obols to witness it."),
    ],
    { ...act("Check the wax tablet.", "seal", "witness"), challenge: "lease" },
    refuse,
  ),
  seal: scene(
    [
      beat(
        "You press your seal into the wax. Damaris pays you from her own purse.",
        "Damaris",
      ),
      d(
        "Here’s your two. You’d be amazed how often a man forgets which boat he meant.",
        "dry",
      ),
    ],
    act("Let the evening pass."),
  ),
  lost: scene(
    [
      beat(
        "By the time Nikos returns with Doros as a witness, Damaris has already let the bar.",
        "Nikos",
      ),
    ],
    act("Let the evening pass."),
  ),
  sale: scene(
    [
      beat(
        "Bion’s put a stool by the stove. There’s a second one beside it.",
        "Bion",
      ),
      you("Is Nikos coming?"),
      b(
        "He’s taking people across the bay in the skiff. Said he’d come when he’d earned what he used to make fishing.",
        "down",
      ),
      beat("Bion stirs the pot.", "Bion"),
      b("Have you eaten?"),
    ],
    end,
  ),
  grain: scene(
    [
      beat(
        "Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.",
        "Bion",
      ),
      b("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),
      you("And the boat?"),
      b("Still ours."),
      beat("He hands you the tablet.", "Bion"),
      b("Next time somebody asks about my hand, send them to me.", "quiet"),
    ],
    end,
  ),
  hands: scene(
    [
      b(
        "We’ve taken on a lad to do my lifting. Wages come out of my half of the catch.",
      ),
      you("Did you tell Nikos?"),
      b("Showed him. He tried to straighten the fingers for me."),
      beat("He looks towards the pier.", "Bion"),
      b("He was always a bit thick about what he could mend.", "smile"),
    ],
    end,
  ),
  signed: scene(
    [
      beat("Bion is behind the counter, pouring with his left hand.", "Bion"),
      you("I thought you couldn’t afford wine."),
      b("I had five obols left over, didn’t I?", "smile"),
      beat("He gives you the first cup.", "Bion"),
    ],
    end,
  ),
  baths: scene(
    [
      b(
        "Nikos took Doros along to witness the lease. Too late. Somebody else got it.",
      ),
      you("What will you do?"),
      b(
        "There’s another counter to let by the baths. I’m taking a witness with me this time.",
      ),
    ],
    end,
  ),
};
export function passage(s, key) {
  if (key === "afterBion") return scene([b(endings[s.stage].bion)], exit);
  if (key === "afterNikos") return scene([n(endings[s.stage].nikos)], exit);
  return scenes[key];
}
export function opening(s, id) {
  if (endings[s.stage] && id === "Nikos") return "afterNikos";
  if (s.visited && id === "Bion") return "afterBion";
  if (id === "Bion") {
    if (s.stage === "offer" || endings[s.stage]) return s.stage;
    if (s.stage === "bells" || s.stage === "ready") return "waiting";
  }
  if (id === "Nikos") {
    if (["public", "figs", "lease"].includes(s.stage)) return s.stage;
    if (!endings[s.stage]) return "question";
  }
  if (id === "Damaris" && s.stage === "lease") return "lease";
}
