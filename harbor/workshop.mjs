import { workClock } from "./work.mjs";
import {
  act,
  count,
  used,
  capacity,
  items,
  waters,
  recipes,
  merchants,
  quote,
  threshold,
  rank,
  requirement,
  shoal,
} from "./livelihood.mjs";
import { BEAT } from "./travel.mjs";
import { errand } from "./breakfast.mjs";
import { icon } from "./goods.mjs";
const $ = (id) => document.getElementById(id);
function add(parent, tag, cls, text) {
  const el = document.createElement(tag);
  el.className = cls;
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}
function button(parent, label, click, cls = "") {
  const el = add(parent, "button", cls, label);
  el.onclick = click;
  return el;
}
function picture(parent, id) {
  const el = add(parent, "span", "mini");
  el.innerHTML = icon(id);
}
function meter(el, xp) {
  const lv = rank(xp),
    base = threshold(lv);
  const b = add(el, "div", "meter");
  add(b, "i", "").style.width =
    (100 * (xp - base)) / (threshold(lv + 1) - base) + "%";
}
export function workshop({
  account,
  world,
  player,
  travel,
  choose,
  say,
  away,
  clear,
}) {
  const s = account.life,
    panel = $("ledger"),
    page = $("pages"),
    slip = $("receipt"),
    active = $("working");
  const clock = workClock(s);
  let tab = null,
    selected = null,
    moving = false;
  let stamp = 0;
  const tabs = ["bag", "skills"];
  world.sites.sync(s);
  function close() {
    if (!tab) return false;
    panel.hidden = true;
    tab = null;
    tabs.forEach((id) => $(id).setAttribute("aria-expanded", "false"));
    return true;
  }
  function open(id, message = "") {
    clear();
    close();
    tab = id;
    selected = null;
    moving = false;
    if (tabs.includes(id)) $(id).setAttribute("aria-expanded", "true");
    panel.hidden = false;
    slip.textContent = message;
    page.scrollTop = 0;
    render();
  }
  for (const id of tabs) {
    $(id).insertAdjacentHTML("afterbegin", icon(id));
    $(id).onclick = () => (tab === id ? close() : open(id));
  }
  $("putAway").onclick = close;
  function result(command) {
    const r = act(s, command);
    if (!r.error) {
      const interruption = clock.invalid();
      if (interruption) {
        stop();
        r.text = (r.text || "") + " " + interruption;
      }
      account.save();
      world.sites.sync(s);
    }
    if (tab) {
      slip.textContent = r.error || r.text || "";
      render();
    } else if (r.error || r.text) say(r.error || r.text);
    return r;
  }
  function stop() {
    clock.cancel();
    active.hidden = true;
  }
  $("stopWork").onclick = stop;
  function start(spot, dish, once = false) {
    const { error: problem } = clock.start(
      { spot, dish, once },
      travel.snapshot.at / BEAT,
    );
    if (problem) {
      if (spot) open("skills", problem);
      else slip.textContent = problem;
      return;
    }
    close();
    const { job } = clock;
    const id = dish || waters[spot].catch;
    active.hidden = false;
    $("workIcon").innerHTML = icon(id);
    $("workName").textContent = dish
      ? "Cooking · " + items[id].name
      : waters[spot].name + " · " + items[job.tool].name;
    $("reward").textContent = dish
      ? "Turning over the coals…"
      : "Waiting for a bite…";
    $("progress").style.transform = "scaleX(0)";
  }
  function arrive({ id, verb }) {
    switch (verb) {
      case "fish":
        start(id);
        break;
      case "trade":
        open(id);
        break;
      case "cook":
        open("hearth");
        break;
      case "pickup":
        result({ type: "pickup", index: world.targets.get(id).index });
        break;
    }
  }
  function complete(r) {
    if (r.error) {
      active.hidden = true;
      say(r.error);
      return;
    }
    account.save();
    const reward = r.text + " · +" + r.xp + " XP";
    const up = r.up ? r.skill + " level " + r.level + "!" : "";
    $("reward").textContent = reward;
    if (tab) render();
    if (r.finished) {
      active.hidden = true;
      say(reward + (r.reason ? " · " + r.reason : ""), up || "Finished");
    } else if (up) {
      const unlocked =
        r.skill === "Fishing"
          ? Object.values(waters).find((w) => w.level === r.level)?.catch
          : Object.keys(recipes).find((id) => recipes[id].level === r.level);
      say(unlocked ? "Unlocked · " + items[unlocked].name : reward, up);
    }
  }
  function update(t) {
    for (const event of clock.advance(travel.snapshot.at / BEAT))
      complete(event);
    if (tab === "skills" && stamp !== shoal(s.tick)) render();
    const f = clock.progress(travel.view.at / BEAT);
    if (clock.job) $("progress").style.transform = "scaleX(" + f + ")";
    world.sites.update(t, s, player(), clock.job, f);
  }
  function travelTo(id, verb) {
    if (away()) {
      slip.textContent = "Return to the dock first.";
      return;
    }
    choose({ id, verb });
  }
  function destination(id, verb, name, note, pic) {
    const el = button(page, "", () => travelTo(id, verb), "trip");
    el.dataset.place = id;
    if (pic) picture(el, pic);
    const label = add(el, "span", "label", name);
    if (note) add(label, "small", "", note);
    add(el, "span", "arrow", "›");
    return el;
  }
  function inventory() {
    const grid = add(page, "div", "pack");
    function swap(to) {
      const index = selected;
      moving = false;
      selected = null;
      result({ type: "move", index, to });
    }
    s.bag.forEach((v, i) => {
      const btn = button(
        grid,
        "",
        () => {
          if (selected !== null && (moving || !v)) return swap(i);
          selected = v && i !== selected ? i : null;
          moving = false;
          slip.textContent = "";
          render();
        },
        "slot",
      );
      btn.setAttribute("aria-pressed", selected === i);
      btn.title = v ? items[v.id].name : "Empty slot " + (i + 1);
      btn.setAttribute(
        "aria-label",
        btn.title + (v && v.qty > 1 ? " × " + v.qty : ""),
      );
      if (v) {
        picture(btn, v.id);
        if (v.qty > 1) add(btn, "b", "", v.qty);
        btn.draggable = true;
        btn.ondragstart = (e) =>
          e.dataTransfer.setData("application/x-obol", String(i));
      }
      btn.ondragover = (e) => e.preventDefault();
      btn.ondrop = (e) => {
        e.preventDefault();
        const from = e.dataTransfer.getData("application/x-obol");
        if (from !== "" && s.bag[+from]) {
          selected = +from;
          swap(i);
        }
      };
    });
    const slot = s.bag[selected];
    if (slot) {
      const item = items[slot.id];
      add(page, "h3", "", item.name);
      add(
        page,
        "p",
        "",
        moving
          ? "Select a slot to move or swap."
          : item.about +
              (item.food
                ? " Eat for +25% Fishing XP on " + item.food + " catches."
                : ""),
      );
      const bar = add(page, "div", "actions");
      const use = (type) => {
        const index = selected;
        selected = null;
        moving = false;
        result({ type, index, point: travel.view.point });
      };
      if (item.food) button(bar, "Eat", () => use("eat"), "primary");
      if (["line", "rod", "net"].includes(slot.id))
        button(bar, "Fish", () => open("skills"), "primary");
      if (["fish", "mullet", "octopus"].includes(slot.id))
        button(bar, "Go to grill", () => travelTo("hearth", "cook"), "primary");
      button(bar, moving ? "Cancel" : "Move", () => {
        moving = !moving;
        render();
      });
      if (!away()) button(bar, "Drop", () => use("drop"));
    } else {
      add(
        page,
        "p",
        "",
        "Select an item to examine it. Drag or use Move to rearrange.",
      );
      destination(
        "shallows",
        "fish",
        "Fish at the inner pier",
        "Sardines · Level 1",
        "fish",
      );
    }
    if (s.fed)
      add(page, "p", "perk", "+25% Fishing XP · " + s.fed + " catches left");
    if (s.pending)
      add(page, "p", "perk", s.pending + " obols waiting for space.");
    if (s.ground.length) {
      add(page, "h3", "", "On the ground");
      s.ground.forEach((v, i) =>
        destination(
          "drop" + i,
          "pickup",
          items[v.id].name + " × " + v.qty,
          "Walk to pick up",
          v.id,
        ),
      );
    }
  }
  function skill(name) {
    const xp = s.xp[name],
      lv = rank(xp);
    const title = add(page, "h3", "", name + " · " + lv);
    add(title, "span", "", xp + " / " + threshold(lv + 1) + " XP");
    meter(page, xp);
  }
  function guide() {
    skill("Fishing");
    stamp = shoal(s.tick);
    for (const [id, w] of Object.entries(waters)) {
      const note = [
        items[w.catch].name,
        items[w.gear[0]].name,
        ...Object.keys(w.cost ?? {}).map((id) => items[id].name),
      ].join(" · ");
      const b = destination(
        id,
        "fish",
        w.name + " · Lv " + w.level,
        note,
        w.catch,
      );
      if (stamp === id) {
        b.classList.add("feeding");
        add(b, "b", "", "Shoal");
      }
    }
    add(
      page,
      "p",
      "",
      "Fish until your bag fills or you move. Follow the gull for a bonus catch and 50% more XP.",
    );
    skill("Cooking");
    destination(
      "hearth",
      "cook",
      "Quayside grill",
      Object.entries(recipes)
        .map(
          ([key, r]) =>
            "Lv " + r.level + " " + items[Object.keys(r.cost)[0]].name,
        )
        .join(" · "),
      "grilled",
    );
    add(page, "h3", "", "Trade");
    for (const [id, shop] of Object.entries(merchants)) {
      destination(
        id,
        "trade",
        shop.name,
        {
          fish: "Gear, bait & fresh fish",
          fruit: "Thyme & provisions",
          counter: "Best prices for hot meals",
        }[id],
        { fish: "rod", fruit: "thyme", counter: "skewer" }[id],
      );
    }
    const q = errand(s);
    add(page, "h3", "", "Breakfast for One");
    if (q.id) destination(q.id, q.verb, q.label);
    else add(page, "p", "perk", q.label + " Thaleia pays 3 obols per sardine.");
    if (s.breakfast === "errand")
      destination("Myrto", "talk", "Ask Myrto at the spring", "Optional");
  }
  function row(id, detail) {
    const el = add(page, "div", "wares");
    picture(el, id);
    const label = add(el, "div", "label", items[id].name);
    add(label, "small", "", detail);
    return el;
  }
  function store() {
    const merchant = merchants[tab];
    add(page, "p", "merchant", merchant.line);
    for (const type of ["sell", "buy"]) {
      const selling = type === "sell";
      const stock = Object.keys(selling ? merchant.buys : merchant.stock);
      add(page, "h3", "", selling ? "Sell from bag" : "Buy");
      const owned = stock.filter((id) => !selling || count(s, id));
      if (!owned.length)
        add(
          page,
          "p",
          "",
          "Buys " +
            stock.map((id) => items[id].name.toLowerCase()).join(", ") +
            ".",
        );
      for (const id of owned) {
        const price = quote(s, tab, id, selling);
        const n = count(s, id),
          bulk = selling ? n : items[id].stack ? 5 : 1;
        const el = row(
          id,
          (price ? price + " obol" + (price === 1 ? "" : "s") : "Free") +
            (n ? " · Have " + n : ""),
        );
        const trade = (qty) => result({ type, id, shop: tab, qty });
        button(el, selling ? "Sell" : "Buy", () => trade(1), "primary");
        if (bulk > 1) button(el, selling ? "All" : "×5", () => trade(bulk));
      }
    }
  }
  function grill() {
    skill("Cooking");
    add(
      page,
      "p",
      "",
      "Meals give +25% Fishing XP. The wine bar buys cooked fish.",
    );
    for (const [id, r] of Object.entries(recipes)) {
      const cost = Object.keys(r.cost);
      const reason = requirement(s, null, id);
      const el = row(id, "Lv " + r.level + " · " + r.xp + " XP");
      button(el, "Cook", () => start(null, id, true), "primary").disabled =
        !!reason;
      button(el, "All", () => start(null, id)).disabled = !!reason;
      add(
        page,
        "p",
        reason ? "" : "perk",
        cost.map((k) => items[k].name + " × " + count(s, k)).join("  +  ") +
          (reason ? " · " + reason : ""),
      );
    }
    destination("shallows", "fish", "Catch sardines", null, "fish");
    destination("fruit", "trade", "Buy thyme", null, "thyme");
  }
  function render() {
    const scroll = page.scrollTop;
    page.replaceChildren();
    $("ledgerTitle").textContent =
      {
        bag: "Bag · " + used(s) + "/" + capacity,
        skills: "Skills",
        hearth: "Quayside grill",
      }[tab] || merchants[tab].name;
    $("pocket").innerHTML = icon("coin") + count(s, "coin");
    if (tab === "bag") inventory();
    else if (tab === "skills") guide();
    else if (tab === "hearth") grill();
    else store();
    if (!account.saved)
      add(page, "p", "", "Saving is unavailable on this device.");
    page.scrollTop = scroll;
  }
  return { update, stop, arrive, close };
}
