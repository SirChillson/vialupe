import { act, count } from "./livelihood.mjs";

const steps = {
  new: ["Nikos", "Speak to Nikos about the cat"],
  errand: ["Thaleia", "Take the coin to Thaleia"],
  story: ["Thaleia", "Tell Thaleia about Myrto"],
  refund: ["Nikos", "Return the coin to Nikos"],
  bowl: ["bowl", "Put a sardine in the cat’s bowl"],
  watch: ["bowl", "Feed the cat before the first shift"],
  jar: [null, "The cat’s meals are paid for till summer."],
  regulars: [null, "Nikos buys his own dinner here now."],
  hired: [null, "There’s a stool for the new gull keeper."],
};
export function errand(s) {
  const [id, label] = steps[s.breakfast];
  return { id, label, verb: id === "bowl" ? "feed" : "talk" };
}

const line = (who, text, mood) => ({ who, text, mood });
const you = (text, mood) => line("you", text, mood);
const aside = (who, text) => ({ who, text, silent: true });
const option = (label, run) => ({ label, run, silent: true });

export function breakfast({
  account,
  sequence,
  choose,
  say,
  leave,
  save,
  world,
}) {
  const s = account.life;
  const end = option("Leave.", leave);
  const finish = (choice, stall = false) => {
    const result = act(s, { type: "breakfast", choice, stall });
    world.sites.sync(s);
    save();
    leave();
    say(
      result.error ?? result.text ?? errand(s).label,
      s.credit ? "Breakfast for One · Complete" : "Breakfast for One",
    );
  };
  function speak(id, ordinary) {
    const other = option("Ask about something else.", ordinary);
    const tell = (text, mood) => line(id, text, mood);
    if (id === "Nikos" && s.breakfast === "new") {
      sequence(
        [
          tell(
            "Here. Pay for the cat’s breakfast tomorrow, would you? Don’t say who sent it.",
            "quiet",
          ),
        ],
        [
          option("Why can’t you do it?", () =>
            sequence(
              [
                you("Why can’t you do it?", "curious"),
                tell(
                  "I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills.",
                ),
                tell(
                  "She’ll take it from you. Tell Thaleia you’re fond of the cat.",
                ),
              ],
              [option("Take the coin.", () => finish("take")), end],
            ),
          ),
          option("Take the coin to Thaleia.", () => finish("take")),
          other,
          end,
        ],
      );
      return true;
    }
    if (id === "Myrto" && s.breakfast === "errand") {
      sequence(
        [
          tell(
            "You’re going to the fish stall? Take this along. It’s for the cat.",
          ),
        ],
        [
          option("Somebody’s paid for tomorrow.", () =>
            sequence(
              [
                you("Somebody’s paid for tomorrow."),
                tell("Friday, then.", "dry"),
                you("Is everybody doing this?", "startled"),
                tell("Oh, I hope so.", "smile"),
                tell(
                  "When I came here, I slept under the baths. Thaleia’s father paid me a fish a day to keep the gulls off his stall.",
                ),
                you("Did it work?"),
                tell("He gave me a stool. An hour in, I’d be asleep."),
                aside(id, "She wipes the wet coin on her skirt."),
                tell("He’d wake me up to pay me.", "quiet"),
              ],
              [
                option("I’ll tell her about the stool. Keep your coin.", () =>
                  finish("hear"),
                ),
              ],
            ),
          ),
          other,
          end,
        ],
      );
      return true;
    }
    if (id === "Thaleia") {
      const trade = option("Trade at the stall.", () =>
        choose({ verb: "trade", id: "fish" }),
      );
      if (["errand", "story"].includes(s.breakfast)) {
        const endings = [
          option("Put it in the jar.", () =>
            sequence(
              [
                tell(
                  "I’ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?",
                ),
              ],
              [option("I’ll feed him.", () => finish("pool"))],
            ),
          ),
          option("Would you like me to give it back?", () =>
            sequence(
              [
                tell("Please. Tell him the stall’s doing all right."),
                you("Is it?", "wary"),
                tell(
                  "It will be if I can get them to buy their own bloody dinners.",
                  "dry",
                ),
              ],
              [option("Take the coin back.", () => finish("return"))],
            ),
          ),
          option("Let me think.", leave),
        ];
        if (s.breakfast === "story")
          endings.unshift(
            option("Myrto told me about her first job.", () =>
              sequence(
                [
                  you(
                    "Your father used to pay Myrto in fish. Could you do that for somebody?",
                  ),
                  tell("Pay them to do what?"),
                  you("Keep the gulls off tomorrow."),
                  aside(
                    id,
                    "Thaleia turns the jar over. She counts the coins into little piles of three.",
                  ),
                  tell(
                    "There’s a lad who comes round at closing time for the heads. Says he’s got six cats at home.",
                  ),
                  tell(
                    "I’ll ask him. Here, give ours his fish. I’m going to see if we’ve still got that stool.",
                  ),
                ],
                [option("I’ll feed him.", () => finish("hire"))],
              ),
            ),
          );
        sequence(
          [tell("Can I get you something?")],
          [
            option("Somebody’s paid for the cat’s breakfast.", () =>
              sequence(
                [
                  you("Somebody’s paid for the cat’s breakfast."),
                  tell("Was it Nikos?"),
                  you("I’d rather keep that to myself."),
                  aside(
                    id,
                    "She lifts the lid of a jar. There are eleven coins inside.",
                  ),
                  tell("That’s just this week."),
                ],
                endings,
              ),
            ),
            trade,
            other,
            end,
          ],
        );
        return true;
      }
      const note = {
        jar: "He’s paid up till the middle of summer.",
        hired: "Don’t sit there. That’s somebody’s job.",
        regulars:
          "Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",
        bowl: "His bowl’s beside the stall. Mind your fingers.",
        watch: "There’s his bowl. You can use one of mine.",
      }[s.breakfast];
      if (note) {
        sequence([tell(note)], [trade, other, end]);
        return true;
      }
    }
    if (id === "Nikos" && s.breakfast === "refund") {
      sequence(
        [
          you(
            "Thaleia says the stall’s doing all right. She’d like you to buy your own dinner.",
          ),
          tell("Well. In that case, I’ll have a mullet."),
          aside(id, "He holds out the coin again."),
          you("You can do that bit yourself."),
        ],
        [option("Leave him to it.", () => finish("return"))],
      );
      return true;
    }
    return false;
  }
  function bowl() {
    const choices = [];
    if (count(s, "fish"))
      choices.push(
        option("Give him one of your sardines.", () => finish("feed")),
      );
    choices.push(
      option("Use the fish Thaleia set aside.", () => finish("feed", true)),
      option("Catch a fresh one at the inner pier.", () =>
        choose({ verb: "fish", id: "shallows" }),
      ),
      end,
    );
    sequence(
      [
        aside(
          "cat",
          "You tap the rim of the bowl. A paw comes down on your hand to keep it there.",
        ),
      ],
      choices,
    );
  }
  return { speak, bowl };
}
