// All skills share the same thresholds. Tune hourly rates on activities.
// The last seven levels double lifetime XP. Between 20 and 92, interpolate
// log XP with matching slopes so no level suddenly costs less than the last.
export const cap = 99;
export const maxXP = 40_000_000;
export const curveVersion = 1;
const early = (level) => 96 * (level - 1) ** 2.28;
function build(level) {
  if (level <= 20) return Math.round(early(level));
  if (level >= 92) return Math.round(maxXP * 2 ** ((level - cap) / 7));
  const t = (level - 20) / 72;
  const a = Math.log(early(20)),
    b = Math.log(maxXP / 2);
  const slopeA = (72 * 2.28) / 19,
    slopeB = (72 * Math.LN2) / 7;
  const curve =
    a +
    (b - a) * t * t * (3 - 2 * t) +
    t * (1 - t) * ((1 - t) * slopeA - t * slopeB);
  return Math.round(Math.exp(curve));
}
const xpTable = Array.from({ length: cap + 1 }, (_, i) => (i ? build(i) : 0));
export function threshold(level) {
  return xpTable[Math.min(cap, Math.max(1, level))];
}
export function rank(xp) {
  let low = 1,
    high = cap;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (xpTable[mid] <= xp) low = mid;
    else high = mid - 1;
  }
  return low;
}

// Older TEST profiles used 32*(level-1)^2. Preserve the earned level and
// fraction of the current level. Round down so a load can't award a level.
export function restoreXP(xp, version) {
  if (version >= curveVersion) return Math.min(maxXP, xp);
  const n = Math.floor(Math.sqrt(xp / 32));
  if (n >= cap - 1) return maxXP;
  const start = threshold(n + 1);
  const fraction = (xp - 32 * n * n) / (32 * (2 * n + 1));
  return start + Math.floor(fraction * (threshold(n + 2) - start));
}
