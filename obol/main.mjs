import { Lyre } from "./music.mjs";
import { View } from "./scene.mjs";
import { entities, zones } from "./province.mjs";
import {
  Game,
  MS,
  quest,
  used,
  level,
  combat,
  maxHp,
  maxFavor,
  price,
  fee,
  fare,
  describe,
  fresh,
  blocked,
  nextHit,
  attackStyle,
} from "./engine.mjs";
import {
  gods,
  items,
  skills,
  mobs,
  wares,
  recipes,
  gossip,
  quests,
  orders,
  order,
} from "./content.mjs";
import { defs, icon } from "./icons.mjs";
import { drawMap } from "./map.mjs";
import { skins, hairs, cloth } from "./actors.mjs";
const $ = (id) => document.getElementById(id);
const slot = ["2", "3"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "1";
const keyFor = (k) => "obol.portus.v1" + (k === "1" ? "" : "." + k);
const saveKey = keyFor(slot);
const esc = (s) => String(s).replace(/[&<>"']/g, (a) => "&#" + a.charCodeAt(0) + ";");
const pairs = Object.entries,
  keys = Object.keys;
let saved,
  sound = true,
  savedOK = true,
  lyre,
  music = false;
try {
  saved = JSON.parse(localStorage.getItem(saveKey));
  sound = localStorage.getItem("obol.muted") !== "yes";
  music = localStorage.getItem("obol.music") === "yes";
} catch {}
const game = new Game(saved?.version === 1 ? saved : fresh(), event),
  s = game.s;
const mobile = () => innerWidth <= 720 || innerHeight <= 570;
let panel = mobile() ? "" : "Inventory",
  filter = "All",
  modal = "",
  preview = null,
  shopTab = "Buy",
  reply = "",
  messages = [],
  noticeAt,
  selection = "",
  audio,
  hover = "",
  lastHUD = "",
  lastSave = "",
  time = 0;
let view;
const tabs = {
  Inventory: "bag",
  Equipment: "armor",
  Skills: "skills",
  Quests: "scroll",
  Prayers: "shrine",
};
const hotkeys = [
  ["Athena", "shield", "Aegis • protect from melee"],
  ["Artemis", "bow", "Moon veil • protect from ranged"],
  ["Ares", "wand", "Iron will • protect from magic"],
  ["special", "blade", "Special attack • bow, pike or net"],
  ["eat", "bread", "Eat the best ration for missing HP"],
  ["clean", "water", "Drink vinegar water to clear wine"],
];
function btn(cmd, label, cls = "", tip = "") {
  return (
    '<button data-do="' +
    cmd +
    '" class="' +
    cls +
    '" ' +
    (tip ? 'aria-label="' + esc(tip.split("|")[0]) + '" data-tip="' + esc(tip) + '"' : "") +
    ">" +
    label +
    "</button>"
  );
}
const row = (cmd, title, desc = "", img = "", cost = "") =>
  btn(
    cmd,
    (img ? icon(img) : "") +
      "<span>" +
      title +
      (desc ? "<small>" + desc + "</small>" : "") +
      "</span><b>" +
      cost +
      "</b>",
    "row",
  );
const primary = (cmd, title) => btn(cmd, title, "primary");
const header = (name, aside = "") => '<div class="head"><h3>' + name + "</h3>" + aside + "</div>";
const bar = (n, max, style, img = "") =>
  '<div class="bar ' +
  style +
  '"><i style="width:' +
  (n / max) * 100 +
  '%"></i><b>' +
  Math.ceil(n) +
  " / " +
  max +
  "</b>" +
  (img ? icon(img) : "") +
  "</div>";
$("ui").innerHTML =
  defs +
  `
<div id="shade"></div><div id="labels"></div><div id="floats"></div>
<button id="profile" data-do="creator" data-tip="Character creator|Change name and appearance"><div id="portrait" class="round">${icon("helmet")}</div><div id="stats" class="pane"></div></button>
<button id="tracker" data-do="guide"></button><div id="effects"></div>
<button id="location" data-do="map"></button>
<div id="radar"><canvas id="minimap" width="520" height="520" aria-label="Click minimap to move"></canvas>
<button id="north" class="round" data-do="north" data-tip="Face north">N</button>
${btn("settings", icon("settings"), "round util", "Settings & controls")}
<button id="audio" data-do="sound" class="round util audio" aria-label="Toggle audio"></button>
${btn("map", icon("map"), "round expand", "Province map • M")}</div>
<div id="encounter"></div>
<div id="side"><div id="tabs"></div><section class="pane" id="panel"></section></div>
<div id="log" class="pane"><div id="filters"></div><div id="feed"></div></div>
<div id="belt" class="pane"></div><button id="activity" data-do="stop"></button>
<div id="modal" hidden></div><div id="context"></div><div id="tooltip"></div><div id="notice" role="status"></div>`;
function put(id, html) {
  const el = $(id);
  if (el._html !== html) {
    el.innerHTML = html;
    el._html = html;
  }
}
function play(freq = 520, duration = 0.11, volume = 0.04) {
  if (!audio || !sound) return;
  const osc = audio.createOscillator(),
    g = audio.createGain(),
    now = audio.currentTime;
  osc.type = "triangle";
  osc.frequency.value = freq;
  g.gain.setValueAtTime(volume, now);
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(g);
  g.connect(audio.destination);
  osc.start();
  osc.stop(now + duration);
}
function save() {
  try {
    let value = JSON.stringify(s);
    if (lastSave !== value) {
      localStorage.setItem(saveKey, value);
      lastSave = value;
    }
  } catch {
    if (savedOK) {
      savedOK = false;
      log("Storage unavailable. Progress lasts for this session.", "Game");
    }
  }
}
function log(text, type = "Game") {
  messages.push({ text, type });
  if (messages.length > 120) messages.shift();
  feed();
}
function feed() {
  put(
    "filters",
    ["All", "Game", "Combat", "Skills"]
      .map((f) => btn("filter:" + f, f, f === filter ? "chosen" : ""))
      .join("") +
      btn(
        "togglelog",
        $("feed").hidden || (innerWidth <= 940 && !$("log").classList.contains("open"))
          ? "Log +"
          : "−",
        "",
        "Toggle log",
      ),
  );
  put(
    "feed",
    messages
      .filter(
        (m) =>
          filter === "All" ||
          m.type === filter ||
          (filter === "Game" && ["Quest", "Trade", "Level"].includes(m.type)),
      )
      .map((m) => '<div><em class="' + m.type + '">[' + m.type + "]</em> " + esc(m.text) + "</div>")
      .join(""),
  );
  $("feed").scrollTop = $("feed").scrollHeight;
}
function notice(text) {
  $("notice").textContent = text;
  clearTimeout(noticeAt);
  noticeAt = setTimeout(() => ($("notice").textContent = ""), 2600);
}
function float(id, text, style = "") {
  const a = view?.actors?.[id];
  if (!a) return;
  const p = view.project(a.root.position.x, id === "boss" ? 3.2 : 2.22, a.root.position.z);
  const el = document.createElement("div");
  el.className = "float " + style;
  el.style.left = p.x + "px";
  el.style.top = p.y + "px";
  el.textContent = text;
  $("floats").append(el);
  setTimeout(() => el.remove(), 1400);
}
function event(m) {
  switch (m.type) {
    case "warp":
      close();
      view.yaw = m.zone === "port" ? 0.43 : 0;
      view.pitch = m.zone === "port" ? 0.5 : 0.72;
      notice(zones[m.zone]);
      log("Entered " + zones[m.zone] + ".");
      break;
    case "visit":
      reply = m.reply || "";
      shopTab = "Buy";
      show("visit");
      break;
    case "xp":
      float("player", "+" + m.n + " " + m.id);
      play(760, 0.15);
      break;
    case "hit": {
      float(m.id, m.damage || "Block", "damage");
      const a = view.actors[m.id === "player" ? s.enemy : "player"];
      if (a) a.last = time;
      view.impact(m.id, m.damage, time);
      play(m.id === "player" ? 92 : 176, 0.21, 0.09);
      break;
    }
    default:
      log(m.text, m.type);
      if (
        (m.type !== "Skills" && m.type !== "Combat") ||
        m.text.includes("Seizure") ||
        m.text.includes("locked")
      )
        notice(m.text);
      if (m.type === "Level") {
        play(660, 0.26);
        setTimeout(() => play(880, 0.35), 115);
      }
  }
}
function side() {
  put(
    "tabs",
    pairs(tabs)
      .map(([tab, img]) =>
        btn("tab:" + tab, icon(img), "tile " + (panel === tab ? "active" : ""), tab),
      )
      .join(""),
  );
  if (!panel) return put("panel", "");
  let html = header(
    panel,
    "<small>" +
      (panel === "Inventory"
        ? used(s.bag) + " / 28"
        : panel === "Skills"
          ? "Total " + keys(skills).reduce((a, k) => a + level(s, k), 0)
          : "") +
      "</small>",
  );
  if (panel === "Inventory") {
    html +=
      '<div id="inventory">' +
      pairs(s.bag)
        .map(([id, n]) => {
          const i = items[id];
          return (
            btn(
              "use:" + id,
              icon(i.icon) + (i.stack ? "<span>" + n + "</span>" : ""),
              "slot",
              i.name +
                "|" +
                i.desc +
                "|" +
                (i.slot
                  ? "Equip"
                  : i.heal
                    ? "Eat"
                    : i.god || id === "water"
                      ? "Drink"
                      : "Inspect") +
                " • Right-click for options",
            ) +
            (i.stack
              ? ""
              : Array(n - 1)
                  .fill(btn("use:" + id, icon(i.icon), "slot", i.name + "|" + i.desc))
                  .join(""))
          );
        })
        .join("") +
      '<div class="slot"></div>'.repeat(28 - used(s.bag)) +
      "</div>";
  } else if (panel === "Equipment") {
    html +=
      "<small>" +
      attackStyle(s) +
      " • Combat level " +
      combat(s) +
      "</small>" +
      ["hand", "off", "body"]
        .map((k) => {
          let i = items[s.gear[k]];
          return i
            ? row("remove:" + k, i.name, "Unequip • " + i.desc, i.icon)
            : "<p>Empty " + (k === "off" ? "off-hand" : k) + "</p>";
        })
        .join("") +
      primary("creator", "Edit character");
  } else if (panel === "Skills") {
    html += pairs(skills)
      .map(([k, [img, desc]]) =>
        row(
          "skill:" + k,
          k,
          (s.xp[k] || 0) + " / " + level(s, k) ** 2 * 40 + " XP",
          img,
          level(s, k),
        ),
      )
      .join("");
  } else if (panel === "Quests") {
    html +=
      keys(s.journal)
        .map((id) => {
          let q = quest(s, id);
          return q
            ? row("track:" + id, q.name, q.hint, id === s.tracked ? "star" : "scroll")
            : "<p>✓ " + quests[id].name + "</p>";
        })
        .join("") + primary("map", "Province map");
  } else
    html +=
      pairs(gods)
        .map(([k, g]) =>
          row(
            "pray:" + k,
            k + " • " + s.rep[k],
            blocked(s, k) ? "Locked" : g.style ? "Guard against " + g.style : "Restore health",
            g.icon,
            s.prayer === k ? "On" : "",
          ),
        )
        .join("") + row("go:shrine", "Visit shrine", "Bless wine or restore Favor", "shrine");
  put("panel", html);
}
function hud() {
  const q = quest(s),
    h = nextHit(s),
    m = s.mobs[s.enemy],
    e = entities[s.enemy];
  put(
    "stats",
    '<div id="name">' +
      esc(s.look.name) +
      "<small>Lvl " +
      combat(s) +
      "</small></div>" +
      bar(s.hp, maxHp(s), "", "heart") +
      bar(s.favor, maxFavor(s), "blue", "star"),
  );
  put("tracker", q ? "<h3>" + icon("scroll") + q.name + "</h3><span>" + q.hint + "</span>" : "");
  put(
    "location",
    h
      ? ""
      : '<div class="title">' +
          zones[s.zone] +
          "</div><small>" +
          (s.zone === "port"
            ? s.z > 12
              ? "Vineyards"
              : s.z > 4
                ? "Agora"
                : "Harbor"
            : s.zone === "styx"
              ? "Underworld"
              : "Bathhouse") +
          "</small>",
  );
  put("audio", icon(sound ? "sound" : "mute"));
  put(
    "effects",
    (s.prayer ? s.prayer + " • " + gods[s.prayer].prayer : "") +
      (s.wine
        ? (s.prayer ? "<br>" : "") +
          s.wine.id +
          "’s wine • " +
          gods[s.wine.id].rival +
          " locked " +
          Math.ceil((s.wine.end - s.t) * 0.6) +
          "s"
        : ""),
  );
  $("encounter").className = h?.ticks === 1 ? "impact" : "";
  put(
    "encounter",
    h
      ? "<h3>" +
          e.name +
          "</h3>" +
          bar(m.hp, mobs[e.model].hp, "") +
          "<p>" +
          (h.heavy ? "Asset Seizure • " : "") +
          h.style +
          " in " +
          h.ticks +
          (h.ticks === 1 ? " tick" : " ticks") +
          " • " +
          keys(gods).find((k) => gods[k].style === h.style) +
          '</p><div class="beats">' +
          Array.from(
            { length: mobs[e.model].speed },
            (_, i) => '<i class="' + (h.ticks > i ? "lit" : "") + '"></i>',
          ).join("") +
          "</div>" +
          btn("stop", "Disengage")
      : "",
  );
  put(
    "belt",
    hotkeys
      .map(([k, img, tip], i) =>
        btn(
          "hot:" + i,
          icon(img) + "<kbd>" + (i + 1) + "</kbd>",
          "tile " +
            (s.prayer === k
              ? "active"
              : h?.ticks === 1 && gods[k]?.style === h.style
                ? "ready"
                : ""),
          tip + (k === "special" ? " • " + s.charges + " charges" : ""),
        ),
      )
      .join(""),
  );
  let a = s.action;

  put(
    "activity",
    s.bail
      ? "Bailing • " + Math.ceil(s.bail * 0.6) + "s"
      : s.path.length
        ? "Walking" + (a ? " to " + entities[a.id].name : "") + "  ×"
        : a?.skill
          ? a.skill + " • " + a.remaining + " left  ×"
          : "",
  );
  side();
  mapDirty = true;
  $("north").style.transform =
    "translate(" +
    Math.sin(view.yaw) * $("radar").clientWidth * 0.5 +
    "px," +
    (1 - Math.cos(view.yaw)) * $("radar").clientWidth * 0.5 +
    "px)";
  if (modal === "visit" && s.bail) renderModal();
}
function show(name) {
  modal = name;
  put("tooltip", "");
  put("context", "");
  renderModal();
}
function close() {
  document.body.classList.remove("editing");
  modal = "";
  preview = null;
  $("modal").hidden = true;
  put("modal", "");
  put("tooltip", "");
  put("context", "");
}
function visit() {
  let id = s.visit,
    e = entities[id],
    kind = e?.kind;
  if (!e) return "";
  if (kind === "ferry") {
    const f = fare(s);
    return s.bail
      ? "<h3>Bailing the ferry • " + Math.ceil(s.bail * 0.6) + "s</h3>"
      : "<p>My condolences. Cash or credit?</p>" +
          row("ferry:pay", "Pay " + f + " obols", "Carried • " + (s.bag.coin || 0), "coin") +
          row(
            "ferry:bank",
            "Charge " + 3 * f + " to bank",
            "Balance • " + (s.bank.coin || 0),
            "bag",
          ) +
          pairs(s.gear)
            .map(([k, i]) =>
              row(
                "ferry:gear:" + k,
                "Surrender " + items[i].name,
                "Permanent payment",
                items[i].icon,
              ),
            )
            .join("") +
          primary("ferry:bail", "Bail water for 30 seconds");
  }
  if (kind === "bank") {
    return (
      "<p>Coin attracts interest. Unfortunately, just mine.</p>" +
      ["deposit", "withdraw"]
        .map(
          (k, i) =>
            "<h3>" +
            (i ? "Vault" : "Inventory") +
            "</h3>" +
            pairs(i ? s.bank : s.bag)
              .map(
                ([a, n]) =>
                  '<div class="flex">' +
                  row(
                    k + ":" + a,
                    items[a].name + " × " + n,
                    i ? "Withdraw one" : "Deposit one",
                    items[a].icon,
                  ) +
                  (n > 1 ? btn(k + ":" + a + ":all", "All") : "") +
                  "</div>",
              )
              .join(""),
        )
        .join("")
    );
  }
  if (wares[id]) {
    const buy = shopTab === "Buy";
    const switches =
      '<div class="flex">' +
      primary("shop:Buy", "Buy") +
      primary("shop:Sell", "Sell") +
      (id === "merchant" ? primary("shop:Orders", "Orders") : "") +
      "</div>";
    if (shopTab === "Orders")
      return (
        switches +
        "<h3>Merchant board</h3><p>Standing orders from the port. Each delivery earns 35 skill XP and 2 standing with its patron. Their rival loses 1.</p>" +
        orders
          .map((o, i) => {
            let j = order(s, i);
            return row(
              "order:" + i,
              j.name,
              describe(j.cost) + " • " + j.patron + " • " + j.skill,
              items[keys(j.cost)[0]].icon,
              j.reward.coin + " obols",
            );
          })
          .join("") +
        "<small>Carrying " +
        describe(s.bag) +
        "</small>"
      );

    return (
      switches +
      "<h3>" +
      icon("coin") +
      " " +
      (s.bag.coin || 0) +
      " obols " +
      (id === "tavern" && s.flags.tavern ? " • Festival discount" : "") +
      "</h3>" +
      (buy ? wares[id] : keys(s.bag).filter((k) => k !== "coin"))
        .map((k) =>
          row(
            (buy ? "buy:" : "sell:") + k,
            (buy ? "" : "Sell ") + items[k].name + (buy ? "" : " × " + s.bag[k]),
            items[k].desc,
            items[k].icon,
            buy ? price(s, k, id) : Math.ceil(items[k].price / 2),
          ),
        )
        .join("")
    );
  }
  if (kind === "shrine") {
    return (
      "<p>Wine buys a blessing and makes a rival jealous. Offer incense for XP or pay for your entire batch.</p><small>Wine × " +
      (s.bag.wine || 0) +
      " • Incense × " +
      (s.bag.incense || 0) +
      " • Obols × " +
      (s.bag.coin || 0) +
      "</small>" +
      primary("restore", "Restore Favor") +
      pairs(gods)
        .map(
          ([k, g]) =>
            "<h3>" +
            k +
            " • " +
            s.rep[k] +
            "</h3><small>" +
            g.buff +
            " • locks " +
            g.rival +
            '</small><div class="flex">' +
            row("bless:" + k, "Offer", "1 incense") +
            row("priest:" + k, "Priest", fee(s, k) + " each") +
            row("penance:" + k, "Penance", "25 obols") +
            "</div>",
        )
        .join("")
    );
  }
  if (recipes[id])
    return (
      recipes[id]
        .map(([out, cost, skill, xp]) =>
          row(
            "craft:" + out,
            items[out].name,
            describe(cost) + " • +" + xp + " " + skill,
            items[out].icon,
          ),
        )
        .join("") +
      "<small>Carrying " +
      describe(s.bag) +
      "</small>"
    );
  let q = keys(s.journal)
    .map((k) => quest(s, k))
    .find((q) => q && (q.turn || q.target) === id);
  let html = reply ? "<p>" + reply + "</p>" : "";
  if (q) {
    let valid = q.target === id && (!q.kill || s.kills[q.kill] > s.hunt[q.id]);
    html += "<h3>" + q.name + "</h3><p>" + (valid ? q.text : q.hint) + "</p>";
    if (valid)
      html += q.choices
        .map((c, i) => row("quest:" + q.id + ":" + i, c.label, c.detail || "", "scroll"))
        .join("");
    else html += primary("go:" + q.target, "Find " + entities[q.target].name);
  } else if (!reply)
    html +=
      "<p>" +
      (id === "cassius" && s.flags.favor
        ? "Yes, yes, I still owe you one."
        : id === "inspector" && s.rep.Athena < 0
          ? "Interesting. You smell remarkably like my missing evidence."
          : gossip[id] || "The fish are biting. The sandals, less so.") +
      "</p>";
  if (kind === "fish") html += primary("fish", "Fish for sardines");
  if (id === "chloe") html += primary("go:vine0", "Harvest grapes");
  if (!q && kind !== "fish") html += primary("close", "Farewell");
  return html;
}
function renderModal() {
  let title = "",
    html = "";
  if (modal === "visit") {
    title = entities[s.visit]?.name || "";
    html = visit();
  }
  if (modal === "map") {
    title = zones[s.zone];
    html =
      '<canvas width="660" height="660" id="atlas"></canvas><p>Click to walk or choose a destination.</p><div id="places">' +
      Object.values(entities)
        .filter((e) => e.zone === s.zone && !/[1-9]$/.test(e.id))
        .map((e) => row("go:" + e.id, e.name, e.action))
        .join("") +
      "</div>";
  }
  if (modal === "guide") {
    let q = quest(s);
    if (!q) {
      close();
      return;
    }
    title = q.name;
    html =
      "<p>" +
      q.hint +
      "</p><small>" +
      (q.need
        ? "Required • " + describe(q.need)
        : q.kill
          ? "Watch the incoming attack style. Use keys 1–3 to guard."
          : "Select a destination to walk there.") +
      "</small>" +
      primary("go:" + q.target, "Go to " + entities[q.target].name) +
      row("tab:Quests", "All quests", "", "scroll") +
      row("map", "Province map", "", "map");
  }
  if (modal === "skill") {
    title = selection;
    html =
      "<p>" +
      skills[selection][1] +
      "</p><small>Level " +
      level(s, selection) +
      " • " +
      (s.xp[selection] || 0) +
      " XP</small>" +
      primary("map", "Explore the map");
  }
  if (modal === "slots") {
    title = "Characters";
    html =
      "<p>Each character has a separate adventure saved in this browser.</p>" +
      ["1", "2", "3"]
        .map((k) => {
          let other;
          try {
            other = JSON.parse(localStorage.getItem(keyFor(k)));
          } catch {}
          return row(
            "slot:" + k,
            other ? esc(other.look.name) : "New character",
            other
              ? "Level " + combat(other) + " • " + zones[other.zone]
              : "Begin in Portus Debitum",
            "helmet",
            slot === k ? "Playing" : "Select",
          );
        })
        .join("");
  }
  if (modal === "settings") {
    title = "Obol";
    html =
      "<h3>Portus Debitum</h3><p>Click to walk, talk, gather or fight. Drag to orbit. Scroll to zoom. Select the compass to face north.</p><p>Use M for the map, I for inventory, Q for quests, Esc to close or stop. Right-click items for details.</p><p>Keys 1–3 guard against melee, ranged and magic. Turn a prayer on with one tick left for a perfect block. Press 4 for a special, 5 for food, 6 to cleanse.</p><small>" +
      (savedOK ? "Progress saves in this browser." : "Browser storage unavailable.") +
      "</small>" +
      primary("creator", "Edit character") +
      row("slots", "Switch character", "", "helmet") +
      row("sound", sound ? "Sound on" : "Sound off", "", "sound") +
      row("music", music ? "Lyre music on" : "Lyre music off", "", music ? "sound" : "mute") +
      row("resetcam", "Reset camera", "", "map") +
      '<p><a href="/">Return to Via Lupe</a></p>';
  }
  if (modal === "creator") {
    title = "Your character";
    html =
      '<input maxlength="14" aria-label="Character name" id="playername" value="' +
      esc(preview.name) +
      '">' +
      [
        ["frame", "Build", ["Broad", "Lean"]],
        ["style", "Style", ["Curls", "Bun", "Beard"]],
      ]
        .map(
          ([k, label, opts]) =>
            "<h3>" +
            label +
            '</h3><div class="flex">' +
            opts
              .map((n, i) =>
                btn("look:" + k + ":" + i, n, "row " + (preview[k] === i ? "active" : "")),
              )
              .join("") +
            "</div>",
        )
        .join("") +
      [
        ["skin", "Skin", skins],
        ["hair", "Hair", hairs],
        ["color", "Sash", cloth],
      ]
        .map(
          ([k, label, opts]) =>
            "<h3>" +
            label +
            "</h3>" +
            opts
              .map(
                (c, i) =>
                  '<button aria-label="' +
                  label +
                  " " +
                  (i + 1) +
                  '" data-do="look:' +
                  k +
                  ":" +
                  i +
                  '" class="swatch ' +
                  (preview[k] === i ? "selected" : "") +
                  '" style="background:' +
                  c +
                  '"></button>',
              )
              .join(""),
        )
        .join("") +
      primary("apply", "Save character");
  }
  let el = $("modal"),
    scroll = el.firstChild?.scrollTop || 0;
  document.body.classList.toggle("editing", modal === "creator");
  el.hidden = false;
  el.className = modal;
  put(
    "modal",
    '<section role="dialog" aria-label="' +
      esc(title) +
      '" class="pane dialog">' +
      header(title, btn("close", "×", "dismiss", "Close")) +
      html +
      "</section>",
  );
  el.firstChild.scrollTop = scroll;
  if (modal === "map") drawMap($("atlas"), s, 0, true);
}
function doAction(cmd) {
  const [type, id, n] = cmd.split(":");
  put("tooltip", "");
  put("context", "");
  play(460, 0.063, 0.019);
  if (s.bail) return;
  switch (type) {
    case "map":
    case "guide":
    case "settings":
    case "slots":
      show(type);
      break;
    case "slot":
      if (id === slot) {
        close();
        break;
      }
      save();
      location.hash = id;
      location.reload();
      break;
    case "skill":
      selection = id;
      show("skill");
      break;
    case "creator":
      if (s.enemy || s.zone === "styx") {
        notice("Finish your encounter first.");
        return;
      }
      game.command("stop");
      preview = { ...s.look };
      show("creator");
      break;
    case "apply":
      preview.name = preview.name.trim().slice(0, 14) || "Aster";
      game.command("look", preview);
      close();
      break;
    case "look":
      preview[id] = +n;
      renderModal();
      break;
    case "shop":
      shopTab = id;
      renderModal();
      break;
    case "track":
      game.command("track", id);
      show("guide");
      break;
    case "close":
      close();
      break;
    case "tab":
      if (modal) {
        close();
        panel = id;
      } else panel = panel === id ? "" : id;
      break;
    case "togglelog": {
      const small = innerWidth <= 940 || innerHeight <= 670;
      if (small) {
        $("log").classList.toggle("open");
        $("feed").hidden = false;
      } else $("feed").hidden = !$("feed").hidden;
      feed();
      break;
    }
    case "filter":
      filter = id;
      feed();
      break;
    case "music":
      music = !music;
      if (music) sound = true;
      try {
        localStorage.setItem("obol.music", music ? "yes" : "no");
        localStorage.setItem("obol.muted", sound ? "no" : "yes");
      } catch {}
      renderModal();
      break;
    case "sound":
      sound = !sound;
      try {
        localStorage.setItem("obol.muted", sound ? "no" : "yes");
      } catch {}
      if (modal) renderModal();
      break;
    case "resetcam":
      view.yaw = 0.43;
      view.pitch = 0.5;
      view.distance = 16.4;
      close();
      break;
    case "north":
      view.yaw = 0;
      break;
    case "go":
      close();
      if (mobile()) panel = "";
      game.command("interact", id);
      break;
    case "fish":
      close();
      game.command("fish");
      break;
    case "hot": {
      let key = hotkeys[id][0];
      if (gods[key]) game.command("pray", key);
      else if (key === "eat") {
        let foods = keys(s.bag)
          .filter((k) => items[k].heal)
          .sort(
            (a, b) =>
              Math.abs(maxHp(s) - s.hp - items[a].heal) - Math.abs(maxHp(s) - s.hp - items[b].heal),
          );
        if (!foods.length) notice("No food. Visit Nysa at the tavern.");
        else game.command("use", foods[0]);
      } else if (key === "clean") {
        if (!s.bag.water) notice("No vinegar water.");
        else game.command("use", "water");
      } else game.command("special");
      break;
    }
    default:
      game.command(type, id, n);
      if (modal) renderModal();
  }
  hud();
  save();
}
document.addEventListener("input", (e) => {
  if (e.target.id === "playername") preview.name = e.target.value;
});
document.addEventListener("pointerdown", () => {
  if (!audio && window.AudioContext) audio = new AudioContext();
  if (audio?.state === "suspended") audio.resume();
  if (audio && !lyre) lyre = new Lyre(audio);
});
document.addEventListener("click", (e) => {
  let cmd = e.target.closest("[data-do]")?.dataset.do;
  if (cmd) {
    doAction(cmd);
    return;
  }
  if (e.target.id === "modal") close();
  if (["minimap", "atlas"].includes(e.target.id)) {
    let full = e.target.id === "atlas",
      r = e.target.getBoundingClientRect(),
      scale = full ? 49 : 26;
    let x = ((e.clientX - r.left) / r.width - 0.5) * scale,
      z = ((e.clientY - r.top) / r.height - 0.5) * scale,
      a = full ? 0 : view.yaw;
    close();
    walk({
      x: Math.round(x * Math.cos(a) + z * Math.sin(a) + (full ? 0 : view.motion.x)),
      z: Math.round(
        -x * Math.sin(a) + z * Math.cos(a) + (full ? (s.zone === "port" ? 4 : 0) : view.motion.z),
      ),
    });
  }
  put("context", "");
});
function popup(id, x, y, html) {
  put(id, html);
  const el = $(id);
  el.style.left = Math.max(7, Math.min(innerWidth - el.offsetWidth - 8, x)) + "px";
  el.style.top = Math.max(7, Math.min(innerHeight - el.offsetHeight - 8, y)) + "px";
}
document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  const cmd = e.target.closest("[data-do]")?.dataset.do;
  if (cmd?.startsWith("use:")) {
    let id = cmd.slice(4),
      item = items[id];
    popup(
      "context",
      e.clientX,
      e.clientY,
      header(item.name) +
        "<p>" +
        item.desc +
        "</p>" +
        row(
          cmd,
          item.slot
            ? "Equip"
            : item.heal
              ? "Eat"
              : item.god || id === "water"
                ? "Drink"
                : "Inspect",
          "",
          item.icon,
        ) +
        row("go:bank", "Visit bank") +
        row("go:merchant", "Visit merchant"),
    );
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modal) close();
    else doAction("stop");
    return;
  }
  if (e.target.tagName === "INPUT" || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  const key = e.key.toLowerCase();
  if (modal) {
    if (key === "m" && modal === "map") close();
    return;
  }
  let cmd = { i: "tab:Inventory", q: "tab:Quests", m: "map", c: "creator", p: "tab:Prayers" }[key];
  if (cmd) doAction(cmd);
  if (/^[1-6]$/.test(key)) doAction("hot:" + (+key - 1));
  if (key === "arrowleft" || key === "arrowright") view.yaw += key === "arrowleft" ? -0.28 : 0.28;
});
let mapDirty = true;
let targets = [],
  drag,
  lastMapYaw;
function walk(point) {
  if (!point) return;
  game.command("walk", point);
  hud();
  save();
  play(248, 0.07, 0.04);
}
function at(x, y) {
  let hits = targets.filter((t) => Math.abs(x - t.x) < t.w && y > t.y && y < t.bottom);
  return hits.sort((a, b) => Math.abs(x - a.x) - Math.abs(x - b.x))[0]?.id;
}
const canvas = $("world");
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, a: view.yaw, p: view.pitch };
  put("tooltip", "");
};
canvas.onpointercancel = () => (drag = null);
canvas.onpointerup = (e) => {
  if (!drag) return;
  if (!drag.moved) {
    let id = at(e.clientX, e.clientY);
    if (id) doAction("go:" + id);
    else if (s.zone === "styx") doAction("go:charon");
    else walk(view.ground(e.clientX, e.clientY));
  }
  drag = null;
};
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
canvas.onwheel = (e) => {
  e.preventDefault();
  view.distance = clamp(view.distance + e.deltaY * 0.011, 6.8, 27);
};
document.addEventListener("pointermove", (e) => {
  let x = e.clientX,
    y = e.clientY;
  if (drag) {
    if (drag.moved || Math.hypot(x - drag.x, y - drag.y) > 6) {
      drag.moved = true;
      view.yaw = drag.a + (drag.x - x) * 0.008;
      view.pitch = clamp(drag.p + (y - drag.y) * 0.006, 0.32, 1.25);
    }
    return;
  }
  if (e.pointerType === "touch") return;
  let tip = e.target.closest("[data-tip]")?.dataset.tip;
  hover = "";
  if (e.target === canvas) {
    hover = at(x, y);
    canvas.style.cursor = hover ? "pointer" : "default";
    if (hover) {
      let a = entities[hover];
      tip = a.action + " " + a.name;
    }
  }
  if (!tip) return put("tooltip", "");
  const [head, ...details] = tip.split("|");
  popup(
    "tooltip",
    x + 14,
    y + 21,
    "<strong>" + esc(head) + "</strong>" + details.map(esc).join("<br>"),
  );
});
function labels() {
  targets = [];
  const goal = quest(s)?.target,
    seen = [],
    list = [];
  for (const e of Object.values(entities)) {
    const id = e.id;
    if (e.zone !== s.zone || s.mobs[id]?.respawn || preview) continue;
    const feet = view.project(e.x, 0, e.z);
    if (!feet.visible) continue;
    let level = mobs[e.model]?.level,
      height =
        id === "boss"
          ? 3.95
          : id === "guard"
            ? 2.57
            : ["boar", "croc"].includes(e.model)
              ? 1.29
              : e.kind === "harvest"
                ? 1.82
                : 2.26;
    let top = view.project(e.x, height, e.z),
      w = Math.max(
        17,
        (feet.y - top.y) *
          (["boar", "croc", "vine", "copper", "tin"].includes(e.model)
            ? 0.76
            : e.model === "fountain"
              ? 0.88
              : 0.28),
      );
    targets.push({ id, x: feet.x, y: top.y, w, bottom: feet.y + 6 });
    const dist = Math.hypot(view.motion.x - e.x, view.motion.z - e.z),
      focus = goal === id;
    if (
      !focus &&
      hover !== id &&
      (dist > (id === "lyra" ? 12 : 8.5) ||
        (["heal", "craft", "mine", "harvest", "steal"].includes(e.kind) && dist > 4))
    )
      continue;
    if (id === "spring" && hover !== id) continue;
    if (!focus && hover !== id && e.kind === "harvest" && seen.some((p) => p.model === "vine"))
      continue;
    top.model = e.model;
    if (
      !focus &&
      hover !== id &&
      seen.some((p) => Math.abs(p.x - top.x) < 110 && Math.abs(p.y - top.y) < 34)
    )
      continue;
    if ((!focus && id !== "boss" && top.y < 65) || (focus && dist > 12) || s.enemy === id) continue;
    seen.push(top);
    list.push({
      id,
      x: top.x,
      y: top.y,
      label: btn(
        "go:" + id,
        (focus ? '<span class="diamond"><b>!</b></span>' : "") +
          e.name +
          (level ? " · Lvl " + level : ""),
        focus ? "focus" : level ? "hostile" : "",
        e.action + " " + e.name,
      ),
    });
  }
  const key = list.map((t) => t.label).join("");
  if (lastHUD !== key) {
    put("labels", key);
    lastHUD = key;
  }
  list.forEach((t, i) => {
    let el = $("labels").children[i];
    el.style.translate = t.x + "px " + t.y + "px";
  });
}
try {
  view = new View(canvas);
  log("Welcome to Obol.", "Game");
  log(
    saved ? "Welcome back, " + s.look.name + "." : "Your ship sank. Your debts survived.",
    "Game",
  );
  if (quest(s)) log(quest(s).hint, "Quest");
  log(
    mobile() ? "Tap to move • Drag to orbit" : "Click to move • Drag to orbit • M for map",
    "Guide",
  );
  if (!saved) log("Select your portrait to customize.", "Guide");
  if (!saved && slot !== "1") doAction("creator");
  hud();
  if (s.zone === "styx") {
    s.visit = "charon";
    show("visit");
  }
  let last = performance.now(),
    acc = 0;
  document.addEventListener("visibilitychange", () => {
    last = performance.now();
  });
  function frame(now) {
    let dt = Math.max(0, Math.min((now - last) / 1000, 1.2));
    last = now;
    time = now / 1000;
    lyre?.update(music && sound && !document.hidden, s.zone !== "port");
    if (!document.hidden) {
      // Capture the command before a tick consumes the first waypoint.
      view.motion.plan(s, acc / MS);
      acc += dt * 1000;
      while (acc >= MS) {
        acc -= MS;
        game.tick();
        hud();
        save();
      }
      if (lastMapYaw !== view.yaw) {
        hud();
        lastMapYaw = view.yaw;
      }
      view.draw(s, time, dt, preview, acc / MS);
      if (mapDirty || view.motion.moving) {
        drawMap($("minimap"), s, view.yaw, false, view.motion);
        mapDirty = false;
      }
      labels();
    }
    requestAnimationFrame(frame);
  }
  frame(last);
  $("loading").remove();
  window.addEventListener("pagehide", save);
  window.addEventListener("resize", () => {
    if (mobile()) panel = "";
    hud();
    feed();
  });
} catch (error) {
  $("loading").textContent = "Obol needs WebGL 2. Enable hardware acceleration and reload.";
  console.error(error);
}
