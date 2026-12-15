// Lines are addressed by key, so choices can converge without duplicating prose.
// Each opening and reply fits a single short exchange on a phone.
export const residents = {
  Thaleia: {
    role: "Fishmonger",
    examine:
      "She can gut a mullet without breaking eye contact. You look away first.",
    opening: "That cat owes me eleven sardines. Twelve.",
    replies: [
      [
        "Are you sure it’s the same cat?",
        "I wasn’t. Then I put a dab of blue on his ear. Next morning there were six of them with blue ears.",
      ],
      [
        "How much for a fish?",
        "Two obols for fresh. One for yesterday’s. If you’re making soup for my husband I’ve got a third price.",
      ],
      [
        "Why keep a tally?",
        "I used to leave one out for him. Then Doros said anything I give away counts as a sale. Theft, on the other hand, is deductible.",
      ],
    ],
  },
  Doros: {
    role: "Clerk of weights",
    examine:
      "Twelve little scratches on his tablet. A thirteenth, very faint, that he’s rubbed out.",
    opening:
      "I count fish for the city. She keeps selling them before I finish.",
    replies: [
      [
        "Does the cat count?",
        "Only up to three, if the business with the baskets is anything to go by.",
      ],
      [
        "Have you tried counting the money?",
        "I suggested that in spring. They sent a man to count me.",
      ],
    ],
  },
  Nikos: {
    role: "Boatman",
    examine:
      "Salt has worked its way into every seam. So has the smell of oranges.",
    opening:
      "Take the skiff out if you like. Bring back at least as much boat as you borrowed.",
    replies: [
      [
        "Why the oranges?",
        "My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company.",
      ],
      [
        "What’s it called?",
        "The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice.",
      ],
    ],
  },
  Lysias: {
    role: "Revenue officer",
    examine: "His good sandals are already pointing towards home.",
    opening: "The tax office is closed for a religious holiday.",
    replies: [
      ["Which god?", "Whichever one lets us go home early."],
      [
        "I’ve come to pay.",
        "A short holiday. Possibly over. What have you got?",
      ],
      ["I’m due a refund.", "A period of mourning has just begun."],
    ],
  },
  Ione: {
    role: "Fruit seller",
    examine: "Purple thumbs. A single grape tucked behind one ear.",
    opening: "A satyr ate half the grapes. He left a very nice review.",
    replies: [
      ["What did he say?", "‘A fine, dry finish.’ That was the wicker basket."],
      [
        "The grape behind your ear…",
        "For my little girl. We play a game where she finds it and I have to be surprised. She’s fourteen now. We still play.",
      ],
    ],
  },
  Myrto: {
    role: "Keeper of the spring",
    examine:
      "There’s a dry patch on the rim of the fountain exactly the shape of her elbow.",
    opening: "One obol for a wish. Two if you want her to keep it to herself.",
    replies: [
      [
        "Who’s listening?",
        "The spring has a nymph. The dolphin’s just the mouthpiece. Watch his little face when someone asks for a bigger one.",
      ],
      [
        "What do people wish for?",
        "In the morning, money. In the evening, someone to come home. By dark they’re usually willing to swap.",
      ],
    ],
  },
  Bion: {
    role: "Quay porter",
    examine:
      "He’s worn a path in the stone between two places he’d rather not be.",
    opening:
      "Looking for the pier? Follow the smell. If it gets better, turn round.",
    replies: [
      [
        "Where’s your cargo?",
        "I’m paid by the crossing. Nobody’s asked what I carry since the funeral.",
      ],
      [
        "Whose funeral?",
        "Old Pallas. He wanted his ashes scattered in the bay. Wind changed. Took us all afternoon to get him off the awnings.",
      ],
    ],
  },
  Kore: {
    role: "Net mender",
    examine:
      "A knot in each end of her belt, in case she forgets. She’s forgotten what.",
    opening:
      "My brother’s been fishing for three days. So far he’s caught a sandal.",
    replies: [
      [
        "Just the one?",
        "He’s gone back for its mate. Says he knows where the shoal is.",
      ],
      [
        "Was it any good?",
        "Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking.",
      ],
    ],
  },
  cat: {
    name: "Harbor cat",
    role: "Debtor",
    examine:
      "A trace of blue on the left ear. A sardine in remarkably poor health.",
    opening: "The cat has declined to comment.",
    replies: [
      [
        "Thaleia says you owe her twelve fish.",
        "The cat sets down the sardine, very deliberately, on your foot.",
      ],
      [
        "Who painted your ear?",
        "He rubs his cheek against your shin. You now have a little blue mark, too.",
      ],
    ],
  },
};
export const fixtures = {
  fountain: {
    name: "Dolphin fountain",
    verb: "Listen to",
    reach: 1.96,
    solid: true,
    examine:
      "The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",
    lines: [
      "Beneath the splash of water, a woman whispers, “I said a little bigger.”",
      "You hear a coin hit the bottom. A moment later, someone down there says, “Ow.”",
      "For a moment the water falls upwards. Myrto carries on picking at her thumbnail.",
    ],
  },
  fish: {
    name: "Fish stall",
    verb: "Inspect",
    landing: [-2.16, 0.54],
    examine:
      "The price of sardines has been scratched out so often you can see daylight through the board.",
    lines: [
      "One little tray under the counter is marked ‘Losses’. It’s lined with a folded blanket.",
    ],
  },
  fruit: {
    name: "Fruit stall",
    verb: "Inspect",
    landing: [5.05, 4.31],
    examine: "Figs at the front, suspiciously round apples at the back.",
    lines: [
      "A notice reads ‘No credit. No exceptions.’ Below it, in a child’s hand, ‘Mum owes me two figs.’",
    ],
  },
  tree: {
    name: "Olive tree",
    examine:
      "Cloth strips tied to a low branch. Someone’s written the name of a ship on each one.",
  },
  house: {
    name: "Harbor house",
    examine:
      "Through an open shutter you hear a couple arguing in whispers. They stop when you do.",
  },
  pot: {
    name: "Amphora",
    examine:
      "There’s a hairline crack in the clay. Someone has mended it with the pitch they use on boats.",
  },
  flowers: {
    name: "Bougainvillea",
    examine:
      "All that trouble to grow a flower the size of a fingernail. The pink bits are leaves.",
  },
  crate: {
    name: "Cargo crate",
    examine: "‘This way up’ is stamped on three different sides.",
  },
  mosaic: {
    name: "Dolphin mosaic",
    examine:
      "Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city.",
  },
  boat: {
    name: "Nikos’s skiff",
    verb: "Board",
    examine:
      "The name on the stern has been painted over twice. You can still make out ‘The Other Woman’.",
  },
};
