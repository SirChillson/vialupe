import { recallStyle } from "./arsenal.mjs";

// Each entry is one item type. A pinned, empty entry reserves its place.
// The station session owns access. Never accept a new inventory from a client.
export const vaultTabs = ["All", "I", "II", "III"];
const limit = 100_000_000;
const amount = (n) => Number.isSafeInteger(n) && n >= 0 && n <= limit;
function validTab(n) {
  return Number.isInteger(n) && n >= 0 && n < vaultTabs.length;
}
export function readVault(raw, items) {
  const bank = {};
  for (const [id, v] of Object.entries(raw ?? {})) {
    if (
      !Object.hasOwn(items, id) ||
      !amount(v?.qty) ||
      !(v.qty || v.pinned === true)
    )
      continue;
    bank[id] = {
      qty: v.qty,
      tab: validTab(v.tab) ? v.tab : 0,
      pinned: v.pinned === true,
    };
  }
  return bank;
}

export function transfer(s, c, items, exchange) {
  const { op, id, qty, tab = 0 } = c;
  if (!validTab(tab)) return "Unknown bank tab.";
  const bank = s.bank;
  if (op === "bag" || op === "worn") {
    const slots = op === "bag" ? s.bag : Object.values(s.equipment);
    const next = { ...bank };
    for (const v of slots) {
      if (!v) continue;
      const old = next[v.id] ?? { qty: 0, tab, pinned: false };
      if (!amount(old.qty + v.qty)) return "That stack is full.";
      next[v.id] = { ...old, qty: old.qty + v.qty };
    }
    if (op === "bag") s.bag.fill(null);
    else {
      for (const key of Object.keys(s.equipment)) s.equipment[key] = null;
      recallStyle(s);
    }
    s.bank = next;
    return;
  }
  if (!Object.hasOwn(items, id)) return "Unknown item.";
  const entry = bank[id];
  if (op === "deposit") {
    if (!amount(qty) || !qty) return "Choose a quantity.";
    const old = entry ?? { qty: 0, tab, pinned: false };
    if (!amount(old.qty + qty)) return "That stack is full.";
    const error = exchange(s, { [id]: qty });
    if (error) return error;
    bank[id] = { ...old, qty: old.qty + qty };
    return;
  }
  if (!entry) return "That item isn’t in the bank.";
  if (op === "withdraw") {
    if (!amount(qty) || !qty || qty > entry.qty)
      return "Choose an available quantity.";
    const error = exchange(s, {}, { [id]: qty });
    if (error) return error;
    entry.qty -= qty;
  } else if (op === "pin") entry.pinned = !entry.pinned;
  else if (op === "move") entry.tab = tab;
  else return "Unknown bank action.";
  if (!entry.qty && !entry.pinned) delete bank[id];
}
