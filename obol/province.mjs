// Integer tile centres, +z south. Both collision and scenery consume these records.
export const docks = [
  [-15, -11],
  [-6, -14],
  [3, -11],
];
export const buildings = [
  [7, -2, 5, 5, "temple"],
  [13, -2, 6, 5, "blue"],
  [18, 0, 4, 6, "house"],
  [-13, 3, 5, 4, "wine"],
  [-18, 4, 4, 5, "house"],
  [-10, 9, 5, 4, "blue"],
  [9, 7, 5, 4, "wine"],
  [15, 7, 5, 4, "house"],
  [1, 12, 5, 4, "blue"],
  [-17, 11, 6, 5, "temple"],
];
export const trees = [
  [-7, 2],
  [-10, -3],
  [4, -4],
  [10, 2],
  [5, 7],
  [-4, 9],
  [18, 6],
  [-12, 13],
  [-14, 19],
  [12, 17],
  [4, 17],
  [-5, 17],
  [-8, 21],
  [16, 20],
  [14, 11],
  [19, 14],
  [-17, 16],
  [8, 20],
  [-1, 22],
  [20, 22],
  [0, 16],
];
export const stalls = [
  [-6, 5, "#bf3830"],
  [2, -3, "#bc3032"],
  [-10, 0, "#277d80"],
  [11, 4, "#ce8332"],
];
export const props = [
  [-4, -4, "barrel"],
  [-3, -4, "crate"],
  [-8, -4, "crate"],
  [-8, -3, "barrel"],
  [-8, 1, "pot"],
  [-6, 4, "crate"],
  [-4, 5, "pot"],
  [4, 0, "pot"],
  [4, 1, "pot"],
  [10, 1, "barrel"],
  [-11, 6, "barrel"],
  [5, 6, "pot"],
  [6, 5, "crate"],
  [6, 6, "barrel"],
  [-2, 8, "pot"],
  [0, -3, "pot"],
  [0, -4, "barrel"],
  [12, 3, "crate"],
];
export const entities = {};
function add(id, name, x, z, kind, model, action, zone = "port") {
  entities[id] = { id, name, x, z, kind, model, action, zone };
}
add("cassius", "Cassius", -3, -1, "talk", "magistrate", "Talk to");
add("lyra", "Lyra", -6, -9, "fish", "sailor", "Fish with");
add("docks", "Customs barge", -6, -13, "steal", "cargo", "Raid");
add("inspector", "Inspector Thalia", 3, -7, "talk", "inspector", "Talk to");
add("merchant", "Milo", 2, -2, "shop", "trader", "Trade with");
add("bank", "Hanno", -9, 1, "bank", "banker", "Bank with");
add("tavern", "Nysa", -7, 6, "food", "tavern", "Trade with");
add("guard", "Harbor Guard", 3, 3, "talk", "guard", "Talk to");
add("spring", "Agora fountain", -2, 4, "heal", "fountain", "Drink from");
add("shrine", "Four-Cornered Shrine", 7, 1, "shrine", "priest", "Pray at");
add("forge", "Bronze forge", 11, 5, "craft", "forge", "Smith at");
add("press", "Wine press", -4, 13, "craft", "press", "Vint at");
add("gate", "Sunken Cistern", 1, 15, "portal", "gate", "Enter");
add("cook", "Cookfire", -8, 6, "craft", "fire", "Cook at");
add("chloe", "Chloe", -7, 14, "talk", "farmer", "Talk to");
add("mine", "Copper vein", 15, 14, "mine", "copper", "Mine");
add("tin", "Tin vein", 17, 15, "mine", "tin", "Mine");
for (let i = 0; i < 6; i++)
  add(
    "vine" + i,
    "Grapevine",
    -11 + (i % 3) * 3,
    15 + Math.floor(i / 3) * 3,
    "harvest",
    "vine",
    "Harvest",
  );
function mob(id, name, x, z, type, zone) {
  add(id, name, x, z, "fight", type, "Attack", zone);
}
mob("boar", "Wild boar", -3, 16, "boar");
mob("boar2", "Wild boar", -10, 21, "boar");
mob("bandit", "Road bandit", 8, 15, "bandit");
mob("bandit2", "Road bandit", 11, 21, "bandit");
add("exit", "Harbor ladder", 0, 9, "portal", "ladder", "Climb", "cistern");
mob("croc", "Sewer croc", -4, 5, "croc", "cistern");
mob("smuggler", "Cultist smuggler", 4, 3, "cultist", "cistern");
mob("boss", "Tiberius the Foreclosed", 0, -6, "boss", "cistern");
add("charon", "Charon", 0, 0, "ferry", "charon", "Talk to", "styx");
export const zones = {
  port: "Portus Debitum",
  cistern: "Sunken Cistern",
  styx: "Banks of the Styx",
};
export const pillars = [
  [-6, -8],
  [6, -8],
  [-6, -2],
  [6, -2],
  [-6, 6],
  [6, 6],
  [-3, 0],
  [3, 0],
];
export const land = (zone, x, z) =>
  zone === "port"
    ? Math.abs(x) <= 20 &&
      z <= 23 &&
      (z >= -5 || docks.some(([d, k]) => Math.abs(d - x) <= 1 && z >= k))
    : zone === "cistern"
      ? Math.abs(z) <= 10 && Math.abs(x) <= 7
      : Math.abs(x) <= 5 && Math.abs(z) <= 4;
const solid = new Set();
for (let x = -20; x <= 20; x++)
  for (let z = -5; z <= 23; z++)
    if (
      buildings.some(
        ([a, b, w, h]) => Math.abs(x - a) < w / 2 + 0.1 && Math.abs(z - b) < h / 2 + 0.1,
      ) ||
      stalls.some(([a, b]) => Math.abs(x - a) <= 1 && z === b) ||
      [...props, ...trees].some(([a, b]) => a === x && b === z) ||
      Math.hypot(x + 2, z - 4) < 1.5
    )
      solid.add(x + "," + z);
export function walkable(zone, x, z) {
  return (
    land(zone, x, z) &&
    !(zone === "port"
      ? solid.has(x + "," + z)
      : zone === "cistern" && pillars.some(([a, b]) => x === a && z === b))
  );
}
export function route(zone, start, goal, range = 0) {
  const queue = [{ x: start.x, z: start.z, path: [] }],
    seen = new Set([start.x + "," + start.z]);
  let best = queue[0],
    score = Infinity;
  for (let i = 0; i < queue.length; i++) {
    const at = queue[i],
      d = Math.hypot(at.x - goal.x, at.z - goal.z);
    if (d < score) {
      score = d;
      best = at;
    }
    if (d <= range) break;
    for (const [a, b] of [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      let x = at.x + a,
        z = at.z + b,
        key = x + "," + z;
      if (seen.has(key) || !walkable(zone, x, z)) continue;
      if (a * b && (!walkable(zone, x, at.z) || !walkable(zone, at.x, z))) continue;
      seen.add(key);
      queue.push({ x, z, path: [...at.path, { x, z }] });
    }
  }
  return best.path;
}
