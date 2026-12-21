import {arch,wineBar} from "./town.mjs";
import {
  passage,
  checkLease,
  opening,
  objective,
  endings,
  replay,
  resolve,
  hint,
  cords,
  title,
} from "./oracle.mjs";
import { portraitPainter } from "./performance.mjs";
import { V, clamp } from "./shapes.mjs";
import { settle, count } from "./livelihood.mjs";
import { breakfast, errand } from "./breakfast.mjs";
const $ = (id) => document.getElementById(id);
const button = (label, fn, host) => {
  const b = document.createElement("button");
  b.textContent = label;
  b.onclick = fn;
  host.append(b);
  return b;
};
const numbers = ["I", "II", "III", "IV"];
let audio;
function ring(mask, soft = false) {
  if (!window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    for (let i = 0; i < 4; i++) {
      if (!(mask & (1 << i))) continue;
      const at = audio.currentTime + 0.058 * i;
      for (const [ratio, vol, tail] of [
        [1, 0.07, 1.4],
        [2.014, 0.025, 0.61],
        [3.8, 0.012, 0.24],
      ]) {
        const tone = audio.createOscillator(),
          envelope = audio.createGain();
        tone.frequency.value = [392, 493.88, 587.33, 783.99][i] * ratio;
        tone.connect(envelope).connect(audio.destination);
        const g = envelope.gain;
        g.setValueAtTime(0.0001, at);
        g.exponentialRampToValueAtTime(soft ? vol * 0.32 : vol, at + 0.007);
        g.exponentialRampToValueAtTime(0.0001, at + (soft ? 0.1 : tail));
        tone.start(at);
        tone.stop(at + tail + 0.03);
      }
    }
  } catch {} // Cue text and the bells themselves always describe the state.
}
const directions = {
  offer:
    "A porter on the quay is looking for a stranger with a good pair of lungs.",
  bells:
    "Bion offered me five obols to shout “Sell it!” when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",
  ready:
    "The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes’s answer about selling Petrel.",
  public:
    "I told Nikos about Bion’s offer. Do I tell him about his brother’s hand too?",
  figs: "I kept quiet. Nikos heard Ione offer a boy two figs on credit.",
  lease:
    "Ione said “Take them, love. Your mother can pay me when she’s got it.” Meet Nikos at the green awning beyond the fruit stall.",
};
export function direct({
  account,
  world,
  view,
  anchor,
  camera,
  choose,
  say,
  player,
  clock,
  release,
  closeJournal,
  clear,
}) {
  const paint = portraitPainter($("portrait"));
  const dialog = $("conversation"),
    ritual = $("ritual");
  const street = world.ritual,
    get = (id) => world.targets.get(id);
  let s = account.oracle,
    recent = account.recent,
    paid = 0,
    mode = null,
    started = 0,
    staged = false,
    person,
    live,
    hidden;
  function save() {
    account.oracle = s;
    account.recent = recent;
    account.save();
  }
  const meal = breakfast({
    sequence,
    choose,
    say,
    leave,
    save,
    world,
    account,
  });
  function remember(text) {
    recent.push(text);
    recent = recent.slice(-34);
  }
  function commit(action, terms) {
    const next = resolve(s, action, terms);
    if (next === s) return false;
    s = next;
    const result = endings[s.stage];
    if (result && action !== "finish") {
      paid = account.life.paid ? 0 : result.fee;
      settle(account.life, paid);
      remember(result.text + (paid ? " +" + paid + " obols." : ""));
    }
    save();
    return true;
  }
  function refresh() {
    const [, text] = objective(s);

    $("beacon").title = text;
    $("beacon").setAttribute("aria-label", text);
    $("beacon").hidden = !!s.visited;
    street.arrange(s,account.life.shrine);
    staged = false;
  }
  refresh();
  function destination() {
    if (s.visited) return showJournal();
    const [id] = objective(s);
    choose({ verb: id === "arch" ? "inspect" : "talk", id });
  }
  $("beacon").onclick = destination;
  function showJournal(away = false) {
    const ending = endings[s.stage];
    $("recap").textContent = ending?.text ?? directions[s.stage];
    $("purse").textContent =
      "Purse · " +
      count(account.life, "coin") +
      " obols" +
      (account.life.pending
        ? " · " + account.life.pending + " held for a free slot"
        : "") +
      (account.saved ? "" : " · Saving unavailable on this device");
    const task = errand(account.life);
    const searching = !account.life.shrine && task.id==="Nikos" && ["offer","bells"].includes(s.stage);
    $("errand").textContent = searching?"Find Nikos at the shrine of Hermes":task.label;
    $("errand").disabled = away || searching || !task.id || !dialog.hidden;
    $("errand").onclick = () => {
      closeJournal();
      choose(task);
    };
    const resume = !dialog.hidden || !!s.visited;
    $("follow").hidden=!resume && s.stage==="bells" && !account.life.shrine;
    $("follow").disabled = away && !resume;
    $("follow").textContent = resume ? "Return" : objective(s)[1];
    $("follow").onclick = () => {
      closeJournal();
      if (!resume) destination();
    };
    $("replay").hidden = !s.visited || !dialog.hidden;
    $("replay").textContent = "Replay quest";
    $("replay").onclick = () => {
      $("replay").textContent = "Replay? Fees are paid once.";
      $("replay").onclick = () => {
        closeJournal();
        s = replay(s);
        recent = [];
        save();
        refresh();
      };
    };
  }
  function leave() {
    if (dialog.hidden && !mode) return;
    paint.release();
    get("Kore").root.visible = true;
    get("counter").root.visible = true;

    person = null;
    live = null;
    if ($("tablet").open) $("tablet").close();
    dialog.hidden = ritual.hidden = true;
    mode = null;
    document.body.classList.remove("inScene");
    save();
    const outcome = endings[s.stage];
    if (staged && outcome && !s.visited) {
      say(
        "The next day · " +
          (paid ? "+" + paid + " obols · " : "") +
          "Find Bion to see how things turned out.",
        title,
      );
    }
    refresh();
    release();
  }
  $("leave").onclick = $("breakOff").onclick = leave;
  function begin(n) {
    clear();
    person = n;
    view.framePair(anchor.position, n.root.position);
    dialog.hidden = false;
    showJournal();
  }
  function show(cue, choices) {
    const actor = cue.who === "you" ? player() : get(cue.who);
    const name = cue.who === "you" ? "You" : actor.name;
    live = cue;
    $("speaker").textContent = cue.silent ? "Portus Debitum" : name;
    $("role").textContent = cue.silent ? "" : (actor.role ?? "");
    $("line").textContent = cue.text;
    dialog.classList.toggle("aside", !!cue.silent);
    dialog.classList.toggle("player", cue.who === "you");
    const replies = $("replies");
    replies.replaceChildren();
    for (const option of choices) {
      const b = button(
        option.label,
        () => {
          if (live === cue && b.isConnected) option.run();
        },
        replies,
      );
      if (option.silent) b.className = "action";
      if (option.next) b.className = "next";
    }
    dialog.scrollTop = 0;
    remember((cue.silent ? "" : name + " · ") + cue.text);
    say(cue.text, cue.silent ? null : name, "Local");
    paint.begin(actor, cue, clock());
  }
  dialog.querySelector(".speech").onclick = () =>
    dialog.querySelector(".next")?.click();
  function sequence(lines, choices, index = 0) {
    if (index + 1 < lines.length)
      show(lines[index], [
        {
          label: "Continue",
          next: true,
          run: () => sequence(lines, choices, index + 1),
        },
      ]);
    else show(lines[index], choices);
  }
  function verify(choice) {
    const tablet = $("tablet"),
      submit = $("sign");
    const terms = {};
    const instruction =
      "Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.";
    const note = $("waxHint");
    note.textContent = instruction;
    submit.disabled = true;
    for (const [id, key, items] of [
      [
        "debt",
        "balance",
        [
          [5, "5"],
          [10, "10"],
          [20, "20"],
          [30, "30"],
        ],
      ],
      [
        "pledge",
        "pledge",
        [
          ["Petrel", "Petrel"],
          ["skiff", "The skiff"],
        ],
      ],
    ]) {
      const row = $(id);
      row.replaceChildren();
      for (const [value, label] of items) {
        const b = button(
          label,
          () => {
            terms[key] = value;
            for (const other of row.children)
              other.setAttribute("aria-pressed", b === other);
            submit.disabled = !(terms.balance && terms.pledge);
            note.textContent = instruction;
          },
          row,
        );
        b.setAttribute("aria-pressed", false);
      }
    }
    $("putBack").onclick = () => tablet.close();
    submit.onclick = () => {
      const issue = checkLease(terms);
      if (issue) {
        note.textContent = issue;
        return;
      }
      if (!commit(choice.event, terms)) return;
      tablet.close();
      remember("› Sealed for 10 obols against the skiff.");
      play(choice.to);
    };
    tablet.showModal();
  }
  function play(key, spoken) {
    const scene = passage(s, key);
    const options = scene.choices.map((c) => ({
      ...c,
      run() {
        if (c.challenge === "lease") return verify(c);
        if (c.event && !commit(c.event)) return leave();
        if (c.silent) remember("› " + c.label);
        if (!c.to) return leave();
        if (c.to === "loud") {
          get("Bion").greet = clock() + 1.75;
          get("Doros").glance = clock() + 2.1;
        }
        play(
          c.to,
          c.silent ? null : { who: "you", text: c.label, mood: c.mood },
        );
      },
    }));
    sequence(spoken ? [spoken, ...scene.lines] : scene.lines, options);
  }
  function speak(n) {
    begin(n);
    const key = opening(s, n.id);
    if (
      !["lease", "public", "figs"].includes(key) &&
      meal.speak(n.id, () => ordinary(n, key))
    )
      return;
    ordinary(n, key);
  }
  function ordinary(n, key) {
    if (key) {
      staged = !endings[s.stage];
      play(key);
      return;
    }
    const heard = new Set();
    function replies() {
      const choices = [];
      const shop = { Thaleia: "fish", Ione: "fruit" }[n.id];
      if (shop)
        choices.push({
          label: "Trade at the stall.",
          silent: true,
          run: () => choose({ id: shop, verb: "trade" }),
        });
      n.replies.forEach(([label, text], i) => {
        if (heard.has(i)) return;
        choices.push({
          label,
          run() {
            heard.add(i);
            sequence(
              [
                { who: "you", text: label },
                {
                  who: n.id,
                  text:
                    n.id === "cat" && i === 0 && world.sites.fed
                      ? "One paw slides over the rim of the bowl. You take the hint."
                      : text,
                  silent: n.id === "cat",
                },
              ],
              replies(),
            );
          },
        });
      });
      choices.push({
        label: n.id === "cat" ? "Leave him to it." : "Goodbye.",
        silent: true,
        run: leave,
      });
      return choices;
    }
    show({ who: n.id, text: n.opening, silent: n.id === "cat" }, replies());
  }

  // Slots for the controls stay with the four physical bells. The same input
  // works with a mouse, touch or an accessibility switch.
  const handles = numbers.map((num, i) =>
    button(
      num,
      () => {
        if (mode !== "cords" || !commit(i)) return;
        const sounded = s.bells & cords[i];
        ring(sounded || cords[i], !sounded);
        panel();
      },
      $("cords"),
    ),
  );
  // The whole bell is a hit target, including the swinging edge above the label.
  ritual.addEventListener("click", (e) => {
    if (mode !== "cords" || s.stage !== "bells" || e.target !== ritual) return;
    const targets = handles.map((b) => b.getBoundingClientRect());
    const pitch = targets[1].x - targets[0].x;
    targets.forEach(({ x, y, width }, i) => {
      if (
        Math.abs(e.clientX - x - width / 2) < pitch * 0.49 &&
        e.clientY >= y - pitch &&
        e.clientY < y + 65
      )
        handles[i].click();
    });
  });
  function panel() {
    const ready = s.stage === "ready",
      sounding = numbers.filter((_, i) => s.bells & (1 << i));
    $("chapter").textContent = ready
      ? "Bell arch · All quiet"
      : "Bell arch · " + (4 - sounding.length) + " of 4 quiet";
    $("task").textContent = ready
      ? "Nikos is waiting at the shrine. Wave when you’re ready."
      : "Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.";
    handles.forEach((b, i) => {
      const loose = !!(s.bells & (1 << i));
      b.textContent = numbers[i];
      b.classList.toggle("tied", !loose);
      b.dataset.state = loose ? "Rings" : "Tied";
      b.setAttribute(
        "aria-label",
        "Pull cord " + numbers[i] + ", " + b.dataset.state,
      );
      b.hidden = ready;
    });
    const row = $("ritualActions");
    row.replaceChildren();
    if (ready)
      button(
        "Wave to Bion",
        () => {
          mode = "walk";
          started = clock();
          if (matchMedia("(prefers-reduced-motion: reduce)").matches)
            return answer();
          $("chapter").textContent = "The first thing you hear";
          $("task").textContent =
            "Nikos whispers to Hermes and covers his ears.";
          row.replaceChildren();
          button("Skip scene", answer, row);
        },
        row,
      );
    else {
      button("Hear loose bells", () => ring(s.bells), row);
      button(
        "Hint",
        () => {
          const path = hint(s.bells);
          $("task").textContent =
            "Try cord " +
            numbers[path[0]] +
            " first. " +
            (path.length === 1
              ? "That’s the last one."
              : "You’ll need " +
                (path.length - 1) +
                " more pull" +
                (path.length === 2 ? "" : "s") +
                " after that.");
        },
        row,
      );
    }
  }
  function atCounter() {
    if (s.stage === "lease") speak(get("Damaris"));
    else if (["signed", "sale"].includes(s.stage)) speak(get("Bion"));
    else return false;
    return true;
  }
  function atArch() {
    if (!["bells", "ready"].includes(s.stage)) return false;
    clear();
    mode = "cords";
    document.body.classList.add("inScene");
    ritual.hidden = false;
    panel();
    return true;
  }
  function answer() {
    if (mode !== "walk") return;
    street.procession(4.5, 0.03);
    mode = "answer";
    staged = true;
    ritual.hidden = true;
    begin(get("Nikos"));
    play("answer");
  }
  function update(t, dt, away) {
    if(!away&&!account.life.shrine&&Math.hypot(anchor.position.x-arch[0],anchor.position.z-arch[1])<5.7){
      account.life.shrine=true;
      save();
      street.arrange(s,true);
      if(!$("journal").hidden)showJournal();
    }
    hidden = away || !dialog.hidden || !!mode || !$("help").hidden;

    street.animate(t, dt, s.bells);
    paint.update(t);
    if (get("Doros").glance > t && person?.id === "Bion")
      get("Doros").root.rotation.y = -1.72;
    if (!mode) {
      if (
        person &&
        Math.hypot(person.point[0]-wineBar[0],person.point[1]-wineBar[1])<2.2 &&
        ["Damaris", "Nikos", "Bion"].includes(person.id)
      ) {
        get("Kore").root.visible = false;
        const side = innerHeight <= 500 && innerWidth > innerHeight;
        return {
          center: [wineBar[0]+(side?1.06:.05),1.18,wineBar[1]-.15],
          yaw: 2.74,
          pitch: 0.141,
          range: Math.max(6.1, 4.65 / camera.aspect),
          shift: side
            ? 0
            : Math.min(innerHeight * 0.19, dialog.offsetHeight * 0.46),
        };
      }
      return;
    }
    get("counter").root.visible = false;
    const elapsed = t - started;
    const aspect = camera.aspect;
    if (mode === "cords") {
      get("Doros").root.visible = false;
      return {
        center: [arch[0],2.42,arch[1]],
        yaw: 0,
        pitch: 0.048,
        range: Math.max(5.32, 5.47 / aspect),
        shift: Math.min(innerHeight * 0.175, $("prompt").offsetHeight * 0.6),
      };
    }
    if (mode === "walk") {
      street.procession(elapsed, dt);
      if (elapsed < 1) player().animate(t, dt, 0, false, true);
      if (elapsed >= 2 && !$("task").textContent.startsWith("A boy"))
        $("task").textContent =
          "A boy puts two figs back in Ione’s basket. She holds them out to him.";
      if (elapsed >= 4.56) answer();
    } else {
      // Hold the blocking while dialogue takes over the actors' faces.
      street.procession(Math.max(4.56, elapsed), dt, false);
    }
    const side = innerHeight <= 500 && innerWidth > innerHeight;
    const shift =
      mode === "walk"
        ? Math.min(innerHeight * 0.16, 85)
        : side
          ? 0
          : Math.min(innerHeight * 0.2, dialog.offsetHeight * 0.47);
    const u = mode === "walk" ? clamp(elapsed / 4.5, 0, 1) : 1;
    return {
      center: [
        arch[0]+(side&&mode==="answer"?-.4:1.16),
        1.25,
        arch[1]-.4+1.53*u,
      ],
      yaw: -0.12 + 0.24 * u,
      pitch: 0.26,
      range: Math.max(7.9 - 1.25 * u, 7.61 / aspect),
      shift,
    };
  }
  function project() {
    const point = (b, p) => {
      p.project(camera);
      b.style.left = (p.x + 1) * 50 + "%";
      b.style.top = (1 - p.y) * 50 + "%";
      return p;
    };
    const icon = $("beacon");
    if (mode === "cords") {
      street.bells.forEach(({ pendulum }, i) => {
        const p = pendulum.getWorldPosition(V());
        p.y -= 0.88;
        point(handles[i], p);
      });
    }
    icon.hidden = !!(hidden || s.visited || (s.stage==="bells"&&!account.life.shrine));
    if (!icon.hidden) {
      const n = get(objective(s)[0]);
      const p = point(
        icon,
        V(n.point[0], n.height ? n.height + 0.42 : 3.56, n.point[1]),
      );
      icon.hidden = p.z > 1 || Math.abs(p.x) > 0.93 || Math.abs(p.y) > 0.9;
    }
  }
  return {
    speak,
    showJournal,
    bowl() {
      if (errand(account.life).id === "bowl") {
        begin(get("cat"));
        meal.bowl();
      } else {
        release();
        say(
          account.life.credit
            ? "The cat is asleep. His ears are keeping watch."
            : "Nikos has been asking who pays for his breakfast.",
          "The cat’s bowl",
        );
      }
    },
    leave,
    update,
    project,
    atArch,
    atCounter,
    get locked() {
      return !!mode;
    },
  };
}
