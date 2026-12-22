import { styles, wielded } from "./arsenal.mjs";
import { stats, pasture } from "./combat.mjs";
import { dropPoint } from "./pickups.mjs";
import { workClock } from "./work.mjs";
import {
  act,
  count,
  items,
  waters,
  recipes,
  merchants,
  quote,
  threshold,
  rank,
  workPlan,
  skills,
  maxHP,
} from "./livelihood.mjs";
import { BEAT } from "./travel.mjs";
import { options, initial } from "./characters/catalog.mjs";
import { bindIcon } from "./pointer.mjs";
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
function picture(parent, id, qty) {
  const el = add(parent, "span", "mini");
  el.innerHTML = icon(id, qty);
}
export function workshop({
  sound,
  fight,
  account,
  world,
  player,
  travel,
  choose,
  say,
  away,
  clear,
  journal,
  menu,
  tip,
}) {
  const s = account.life,
    panel = $("ledger"),
    page = $("pages"),
    exchange = $("exchange"),
    stockPage = $("stock"),
    slip = $("receipt");
  const clock = workClock(s);
  let tab = null,
    counter = null,
    selected = null;
  const tabs = Array.from($("tabs").children);
  const fixed = {
    info: $("help"),
    journalOpen: $("journal"),
    gear: $("equipment"),
  };
  const compact = window.matchMedia("(max-width: 720px), (max-height: 500px)");
  // Older saves could have several identical landing points.
  const placed = [];
  for (const v of s.ground) {
    const point = world.nav.nearest(v.point) ?? [0, 0.29];
    v.point = placed.some(
      ({ point: [x, z] }) => Math.hypot(x - point[0], z - point[1]) < 0.14,
    )
      ? dropPoint(world.nav, point, placed)
      : point;
    placed.push(v);
  }
  world.sites.sync(s);

  function close() {
    if (!counter) return false;
    clear();
    exchange.hidden = true;
    counter = null;
    if (tab === "bag") render();
    tip(null);
    return true;
  }
  function select(id) {
    clear();
    if (compact.matches && id !== "bag") close();
    tab = id;
    selected = null;
    panel.hidden = !tab;
    panel.dataset.tab = id || "";
    for (const btn of tabs) btn.setAttribute("aria-expanded", btn.id === tab);
    for (const [key, el] of Object.entries(fixed)) el.hidden = key !== tab;
    page.hidden = !!fixed[tab];
    panel.scrollTop = 0;
    render();
  }
  function collapse() {
    if (!tab) return false;
    if (selected !== null) {
      selected = null;
      render();
      return true;
    }
    select(null);
    return true;
  }
  for (const btn of tabs) {
    btn.innerHTML = icon(btn.id);
    btn.title = btn.getAttribute("aria-label");
    btn.setAttribute("aria-controls", "ledger");
    btn.onclick = () => select(tab === btn.id ? null : btn.id);
  }
  function popup(id) {
    counter = id;
    select("bag");
    exchange.hidden = false;
    slip.textContent = "";
    stockPage.scrollTop = 0;
    renderShop();
  }
  $("putAway").onclick = close;
  function result(command) {
    if (command.type === "eat" && !fight.canEat) {
      say("Finish chewing first.");
      return;
    }
    const r = act(s, command);
    if (command.type === "eat" && !r.error) fight.eat();
    if (!r.error) {
      const interruption = clock.invalid();
      if (interruption) {
        stop();
        say(interruption);
      }
      account.save();
      world.sites.sync(s);
    }
    const trading = !!command.shop;
    if (r.error && trading) slip.textContent = r.error;
    else {
      slip.textContent = "";
      if (r.error || r.text)
        say(r.error || r.text, null, trading ? "Trade" : "Game");
    }
    refresh();
    return r;
  }
  function stop() {
    if (!clock.job) return false;
    clock.cancel();
    if (tab === "skills") render();
    return true;
  }
  function start(command) {
    const { error } = clock.start(command, travel.snapshot.at / BEAT);
    if (error) {
      if (command.type === "cook") slip.textContent = error;
      else say(error);
      return;
    }
    close();
    if (tab === "skills") render();
  }
  function arrive({ id, verb }) {
    if (verb === "fish") start({ type: "catch", id });
    if (verb === "trade") popup(id);
    if (verb === "cook") popup("hearth");
    if (verb === "pickup")
      result({ type: "pickup", index: world.targets.get(id).index });
  }
  function complete(r) {
    if (r.error) say(r.error);
    else if (r.failed) {
      account.save();
      if (r.residue === "ash") {
        const summary = (n) =>
          n === 1 ? "Your supper turns to ash." : n + " portions burnt to ash.";
        say(summary(1), null, "Game", { key: "ash", quantity: 1, summary });
      }
      if (r.reason) say(r.reason);
    } else {
      account.save();
      const key = r.caught || r.cooked,
        quantity = r.quantity ?? 1;
      const item = items[key],
        name = item.name.toLowerCase();
      const verb = r.caught ? "catch" : "cook";
      const summary = (n) => {
        const article = /^[aeiou]/.test(name) ? "an" : "a";
        const what =
          n === 1
            ? article + " " + name
            : n + " " + (item.plural || name + "s");
        return "You " + verb + " " + what + ".";
      };
      say(summary(quantity), null, "Game", { key, quantity, summary });
      if (r.pearl) say("You find a rose pearl.");
      if (r.up) say(r.skill + " is now level " + r.level + ".");
      if (r.reason) say(r.reason);
    }
    render();
  }
  let lastCast;
  function update(t) {
    for (const event of clock.advance(travel.snapshot.at / BEAT))
      complete(event);

    const job = clock.job,
      progress = clock.progress(travel.view.at / BEAT);
    if (job && job.start !== lastCast && progress >= (job.spot ? 0.355 : 0.1)) {
      lastCast = job.start;
      if (job.spot) {
        const [x, z] = waters[job.spot].point;
        sound.play(job.tool === "net" ? "net" : "float", { x, y: -0.6, z });
      } else sound.play("grill", world.targets.get("hearth").root.position);
    }
    world.sites.update(t, s, player(), job, progress);
  }
  function travelTo(id, verb) {
    if (away()) {
      say("Return to the dock first.");
      return;
    }
    choose({ id, verb });
    if (compact.matches) select(null);
  }
  function action(el, title, hint, actions, primary, confirmTouch = false) {
    bindIcon(el, { title, hint, actions, primary, confirmTouch, menu, tip });
  }
  function report(text, name) {
    if (compact.matches) select(null);
    say(text, name);
  }
  function examine(id) {
    const item = items[id];
    return {
      label: "Examine",
      run: () => {
        const info =
          item.about +
          (item.food
            ? " Heals " +
              item.food +
              ". +25% Fishing XP for " +
              item.food +
              " catches."
            : "");
        if (counter) slip.textContent = info;
        else report(info, item.name);
      },
    };
  }
  function fishing(tool) {
    return Object.entries(waters)
      .filter(([, w]) => !tool || w.gear.includes(tool))
      .map(([id, w]) => ({
        label: "Fish",
        name: w.name,
        run: () => travelTo(id, "fish"),
      }));
  }
  function inventory() {
    const grid = add(page, "div", "pack");
    function swap(index, to) {
      selected = null;
      result({ type: "move", index, to });
    }
    s.bag.forEach((v, i) => {
      const btn = add(grid, "button", "slot");
      btn.setAttribute("aria-pressed", selected === i);
      btn.ondragover = (e) => e.preventDefault();
      btn.ondrop = (e) => {
        e.preventDefault();
        const from = e.dataTransfer.getData("application/x-obol");
        if (from !== "" && s.bag[+from]) swap(+from, i);
      };
      if (v) {
        picture(btn, v.id, v.qty);
        if (v.qty > 1) add(btn, "b", "", v.qty);
      }
      if (selected !== null) {
        btn.onclick = () => swap(selected, i);
        btn.setAttribute("aria-label", "Move to slot " + (i + 1));
        return;
      }
      if (!v) {
        btn.setAttribute("aria-label", "Empty slot " + (i + 1));
        return;
      }
      const { id, qty } = v,
        item = items[id];
      btn.draggable = true;
      btn.ondragstart = (e) => {
        tip(null);
        e.dataTransfer.setData("application/x-obol", String(i));
      };
      const use = (type) => () => {
        if (s.bag[i]?.id === id)
          result({
            type,
            index: i,
            point:
              type === "drop"
                ? dropPoint(world.nav, travel.view.point, s.ground)
                : undefined,
          });
      };
      const merchant = merchants[counter];
      const sell = merchant?.buys[id] != null;
      const meal = !away() && item.food;
      const raw =
        !away() &&
        Object.values(recipes).some((r) => Object.hasOwn(r.cost, id)) &&
        id !== "thyme";
      const choices = () => {
        const entries = [];
        if (merchant) return [...(sell ? offers(id, true) : []), examine(id)];
        if (item.slot) entries.push({ label: "Equip", run: use("equip") });
        if (!away()) {
          if (meal) entries.push({ label: "Eat", run: use("eat") });
          entries.push(...fishing(id));
          if (raw)
            entries.push({
              label: "Go to grill",
              run: () => travelTo("hearth", "cook"),
            });
        }
        entries.push({
          label: "Move",
          run: () => {
            selected = i;
            render();
          },
        });
        if (!away()) entries.push({ label: "Drop", run: use("drop") });
        entries.push(examine(id));
        return entries;
      };
      const title = item.name + (qty > 1 ? " × " + qty : "");
      // Selling is exclusively a context action. While trading, a normal
      // click only checks the price, even for food or a catch.
      if (merchant) {
        const hint =
          title + " · " + (sell ? offers(id, true)[0].name : "Not traded here");
        action(btn, title, hint, choices, () => {
          const box = btn.getBoundingClientRect();
          tip(hint, box.left, box.top);
        });
      } else {
        const first = item.slot || meal || raw ? choices()[0] : null;
        action(
          btn,
          title,
          first ? first.label + " · " + title : title,
          choices,
          first?.run,
        );
      }
    });
  }
  function equipment() {
    const worn = $("worn");
    worn.replaceChildren();
    const look = account.look || initial;
    for (const [key, art] of [
      ["outfit", "gear"],
      ["shoes", "sandals"],
    ]) {
      const piece = add(worn, "div", "trip");
      picture(piece, art);
      add(piece, "span", "label", options[key][look[key] ?? initial[key]]);
    }
    const tools = add(worn, "div", "tools");
    for (const piece of Object.values(s.equipment)) {
      if (!piece) continue;
      const { id } = piece,
        name = items[id].name;
      const link = add(tools, "button", "slot");
      picture(link, id);
      const remove = () => result({ type: "unequip", id });
      action(
        link,
        name,
        "Remove · " + name,
        () => [{ label: "Remove", run: remove }, examine(id)],
        remove,
      );
    }
    for (const tool of ["line", "rod", "net"]) {
      if (!count(s, tool)) continue;
      const link = add(tools, "button", "slot");
      picture(link, tool);
      const name = items[tool].name;
      action(link, name, name, () => [
        ...(away() ? [] : fishing(tool)),
        examine(tool),
      ]);
    }
  }
  function toPasture() {
    if (away()) return;
    choose({ verb: "walk", point: pasture });
    if (compact.matches) select(null);
  }
  function pastureLink() {
    const link = button(page, "", toPasture, "trip trail");
    link.disabled = away();
    picture(link, "hunt");
    add(link, "span", "label", "Boar pasture");
  }
  function combatPanel() {
    const w = wielded(s),
      rolls = stats(s);
    const title = add(page, "div", "armName");
    picture(title, s.equipment.weapon?.id ?? "Strength");
    add(title, "h2", "", w.name);
    const detail =
      (rolls.ticks * 0.6).toFixed(1) +
      "s · Max hit " +
      rolls.max +
      " · Guard " +
      rolls.guard;
    action(title, w.name, detail, () => [
      { label: "Check stats", run: () => report(detail, w.name) },
    ]);
    const life = add(page, "div", "pulse");
    picture(life, "Vitality");
    const hp = add(life, "span", "", s.hp + " / " + maxHP(s));
    hp.style.setProperty("--health", (s.hp * 100) / maxHP(s) + "%");
    const list = add(page, "div", "stances");
    for (const [key, style] of Object.entries(styles)) {
      const selected = key === s.style;
      const btn = button(
        list,
        "",
        () => result({ type: "stance", id: key }),
        "stance",
      );
      btn.setAttribute("aria-pressed", selected);

      picture(btn, key);
      add(btn, "span", "", style.name);
      const hint =
        "Trains " + key + " and Vitality · +" + style.bonus + " " + key;
      action(
        btn,
        style.name,
        style.name + " · " + hint,
        () => [
          {
            label: "Select",
            name: style.name,
            run: () => result({ type: "stance", id: key }),
          },
          { label: "Check style", run: () => report(hint, style.name) },
        ],
        () => result({ type: "stance", id: key }),
      );
    }
    if (!s.issued)
      button(
        page,
        "Claim practice set",
        () => result({ type: "kit" }),
        "goldButton",
      );
    else pastureLink();
  }
  function levels() {
    const grid = add(page, "div", "levels");
    for (const skill of skills) {
      const xp = s.xp[skill],
        lv = rank(xp);
      const el = add(grid, "button", "level");
      picture(el, skill);
      add(el, "span", "", String(lv));
      const title = skill + " · " + lv;
      const hint = title + " · " + xp + " / " + threshold(lv + 1) + " XP";
      action(el, title, hint, () => {
        const entries = [];
        if (!away()) {
          if (clock.job?.skill === skill)
            entries.push({ label: working(), run: stop });
          if (skill === "Fishing") entries.push(...fishing());
          if (skill === "Cooking")
            entries.push({
              label: "Go to grill",
              run: () => travelTo("hearth", "cook"),
            });
        }
        entries.push({
          label: "Check XP",
          run: () =>
            report(
              hint +
                (skill === "Fishing" && s.fed
                  ? " · +25% for " + s.fed + " catches"
                  : ""),
            ),
        });
        return entries;
      });
    }
  }
  function places() {
    function destination(id, verb, name, pic) {
      const el = button(page, "", () => travelTo(id, verb), "trip");
      el.disabled = away();
      el.dataset.place = id;
      picture(el, pic);
      add(el, "span", "label", name);
    }
    pastureLink();
    if (s.shrine) destination("arch", "inspect", "Bell arch", "places");
    destination("hearth", "cook", "Quayside grill", "grilled");
    for (const [id, w] of Object.entries(waters))
      destination(id, "fish", w.name, w.catch);
    for (const [id, shop] of Object.entries(merchants))
      destination(
        id,
        "trade",
        shop.name,
        { fish: "rod", fruit: "thyme", counter: "skewer" }[id],
      );
    s.ground.forEach((v, i) =>
      destination("drop" + i, "pickup", items[v.id].name + " × " + v.qty, v.id),
    );
  }
  function offers(id, selling) {
    const shop = counter;
    const price = quote(s, shop, id, selling);
    const bulk = selling ? count(s, id) : items[id].stack ? 5 : 1;
    return (bulk > 1 ? [1, bulk] : [1]).map((qty) => {
      const total = qty * price;
      return {
        label:
          (selling ? "Sell " : "Buy ") + (selling && qty > 1 ? "all" : qty),
        name: total ? total + " obol" + (total === 1 ? "" : "s") : "Free",
        run: () => {
          if (shop === counter)
            result({ type: selling ? "sell" : "buy", shop, id, qty });
        },
      };
    });
  }
  function store() {
    const merchant = merchants[counter];
    const grid = add(stockPage, "div", "wares");
    for (const id of Object.keys(merchant.stock)) {
      const el = add(grid, "button", "slot");
      picture(el, id);
      const title = items[id].name;
      const first = offers(id, false)[0];
      const hint = "Buy " + title + " · " + first.name;
      action(
        el,
        title,
        hint,
        () => [...offers(id, false), examine(id)],
        first.run,
        true,
      );
    }
  }
  function grill() {
    const grid = add(stockPage, "div", "wares");
    for (const [id, recipe] of Object.entries(recipes)) {
      const name = items[id].name;
      const {
        error: reason,
        chance,
        unlocked,
      } = workPlan(s, "cook", id, counter);
      const btn = add(grid, "button", "slot");
      if (reason) btn.classList.add("unavailable");
      picture(btn, id);
      const command = { type: "cook", id, station: counter };
      const cook = () => start({ ...command, once: true });
      const hint = "Cook " + name + (reason ? " · " + reason : "");
      action(
        btn,
        name,
        hint,
        () => [
          { label: "Cook one", run: cook },
          { label: "Cook all", run: () => start(command) },
          {
            label: "Recipe",
            run: () => {
              slip.textContent =
                "Level " +
                recipe.level +
                " · " +
                Object.keys(recipe.cost)
                  .map((k) => items[k].name)
                  .join(" + ") +
                (unlocked ? " · " + chance + "% success" : "");
            },
          },
          examine(id),
        ],
        cook,
        true,
      );
    }
  }
  function renderShop() {
    if (!counter) return;
    const scroll = stockPage.scrollTop;
    stockPage.replaceChildren();
    $("ledgerTitle").textContent =
      counter === "hearth" ? "Quayside grill" : merchants[counter].name;
    $("pocket").hidden = counter === "hearth";
    $("pocket").innerHTML = icon("coin", count(s, "coin")) + count(s, "coin");
    if (counter === "hearth") grill();
    else store();
    stockPage.scrollTop = scroll;
  }
  function render() {
    if (!tab) return;
    tip(null);
    const scroll = panel.scrollTop;
    if (selected !== null && !s.bag[selected]) selected = null;
    page.replaceChildren();
    if (tab === "bag") inventory();
    if (tab === "gear") equipment();
    if (tab === "combat") combatPanel();
    if (tab === "skills") levels();
    if (tab === "places") places();
    if (tab === "journalOpen") journal(away());
    panel.scrollTop = scroll;
  }
  function working() {
    return clock.job ? "Stop " + clock.job.skill.toLowerCase() : null;
  }
  const meter = $("health");
  function health() {
    const max = maxHP(s);
    meter.firstElementChild.textContent = s.hp;
    meter.style.setProperty("--hp", (100 * s.hp) / max + "%");
    meter.classList.toggle("low", s.hp * 4 <= max);
    meter.title = "Health " + s.hp + " / " + max;
    meter.setAttribute("aria-valuemax", max);
    meter.setAttribute("aria-valuenow", s.hp);
  }
  health();
  function refresh() {
    health();
    render();
    renderShop();
  }
  select(compact.matches ? null : "bag");
  return {
    update,
    stop,
    arrive,
    close,
    collapse,
    refresh,
    combatRefresh(drops) {
      health();
      if (tab === "skills" || (drops && tab === "places")) render();
      if (tab === "combat") {
        const hp = page.querySelector(".pulse>span:last-child");
        hp.textContent = s.hp + " / " + maxHP(s);
        hp.style.setProperty("--health", (s.hp * 100) / maxHP(s) + "%");
      }
    },
    get fishing() {
      return !!clock.job?.spot;
    },
    get working() {
      return working();
    },
  };
}
