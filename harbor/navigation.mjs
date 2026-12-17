import { bounds as quay, river } from "./town.mjs";
// World units are metres. Obstacles include a pedestrian's clearance.
export const onLand = (x, z) =>
  (x >= -5.27 &&
    x <= quay.east - 0.42 &&
    z >= quay.north + 0.42 &&
    z <= quay.south - 0.42) ||
  (x >= -9.76 && x <= -5 && Math.abs(z + 3.6) <= 0.91);
export const atSea = (x, z) => x >= -30 && x <= -8.17 && z >= -0.03 && z <= 17;
export function shortestTurn(a, b) {
  return Math.atan2(Math.sin(b - a), Math.cos(b - a));
}
export function pathfinder(blocks) {
  // The two decks are the only gaps in the banks. Represent the rest as
  // ordinary obstacles so even a single long, diagonal click tests the river.
  const { x, bank, crossings, halfWidth } = river;
  blocks = blocks.slice();
  let startZ = quay.north;
  for (const z of [...crossings, quay.south + halfWidth]) {
    const end = z - halfWidth;
    blocks.push([x, (startZ + end) / 2, bank, (end - startZ) / 2]);
    startZ = z + halfWidth;
  }
  // Pad bins by one diagonal step for local links. Long visibility tests
  // still check every intersected obstacle, including thin walls.
  const bins = new Map(),
    bin = (n) => Math.floor(n / 4),
    hash = (i, j) => i + 256 * j;
  for (const b of blocks) {
    const [u, v, w, d = w] = b;
    for (let j = bin(v - d - 0.55); j <= bin(v + d + 0.55); j++)
      for (let i = bin(u - w - 0.55); i <= bin(u + w + 0.55); i++) {
        const k = hash(i, j);
        if (!bins.has(k)) bins.set(k, []);
        bins.get(k).push(b);
      }
  }
  const empty = [],
    nearby = (x, z) => bins.get(hash(bin(x), bin(z))) ?? empty;
  const step = 0.25,
    left = -11,
    top = quay.north - 1,
    stride = Math.ceil((quay.east - left) / step) + 2,
    rows = Math.ceil((quay.south - top) / step) + 2;
  const key = (x, z) =>
    Math.round((x - left) / step) + stride * Math.round((z - top) / step);
  const coord = (i) => [
    (i % stride) * step + left,
    Math.floor(i / stride) * step + top,
  ];
  const free = (x, z) =>
    onLand(x, z) &&
    !nearby(x, z).some(([u, v, w, d]) =>
      d === undefined
        ? (x - u) ** 2 + (z - v) ** 2 < w * w
        : Math.abs(u - x) < w && Math.abs(v - z) < d,
    );
  // Segment tests avoid tunnelling through a corner between two samples.
  // Both endpoints must be legal. A shore-to-pier segment must also cross
  // the quay within the pier's narrow opening.
  const clear = ([x, z], [u, v]) => {
    if (!onLand(x, z) || !onLand(u, v)) return false;
    const dx = u - x,
      dz = v - z,
      length2 = dx * dx + dz * dz;
    if (!length2) return free(x, z);
    if (
      x < -5.27 !== u < -5.27 &&
      Math.abs(z + (dz * (-5.27 - x)) / dx + 3.6) > 0.91
    )
      return false;
    for (const [cx, cz, w, d] of length2 <= 0.3 ? nearby(x, z) : blocks) {
      if (
        cx + w < Math.min(x, u) ||
        cx - w > Math.max(x, u) ||
        cz + (d ?? w) < Math.min(z, v) ||
        cz - (d ?? w) > Math.max(z, v)
      )
        continue;
      const ax = cx - x,
        az = cz - z;
      if (d === undefined) {
        const t = Math.min(1, Math.max(0, (ax * dx + az * dz) / length2));
        if ((ax - dx * t) ** 2 + (az - dz * t) ** 2 < w * w - 1e-10)
          return false;
      } else {
        if ((!dx && Math.abs(ax) >= w) || (!dz && Math.abs(az) >= d)) continue;
        const tx = dx ? (ax - Math.sign(dx) * w) / dx : -Infinity;
        const tz = dz ? (az - Math.sign(dz) * d) / dz : -Infinity;
        const endX = dx ? (ax + Math.sign(dx) * w) / dx : Infinity;
        const endZ = dz ? (az + Math.sign(dz) * d) / dz : Infinity;
        if (Math.max(0, tx, tz) < Math.min(1, endX, endZ) - 1e-10) return false;
      }
    }
    return true;
  };
  // No whole-map scan on load or when a click hits a wall. Find the
  // closest walkable point in expanding rings, then search lazily.
  const open = new Int8Array(rows * stride);
  const passable = (i) => {
    if (i < 0 || i >= open.length) return false;
    if (!open[i]) open[i] = free(...coord(i)) ? 1 : -1;
    return open[i] === 1;
  };
  function nearest(point) {
    if (free(...point)) return point;
    const x = Math.max(-9.76, Math.min(quay.east, point[0])),
      z = Math.max(quay.north, Math.min(quay.south, point[1]));
    const k = key(x, z);
    let best = Infinity,
      dest = null;
    function check(i, j) {
      if ((k % stride) + i < 0 || (k % stride) + i >= stride) return;
      const h = k + i + j * stride;
      if (!passable(h)) return;
      const p = coord(h),
        d = Math.hypot(p[0] - x, p[1] - z);
      if (d < best) {
        best = d;
        dest = p;
      }
    }
    for (
      let r = 0;
      r < Math.max(rows, stride) && r * step <= best + step;
      r++
    ) {
      for (let i = -r; i <= r; i++) {
        check(i, r);
        check(i, -r);
      }
      for (let j = 1 - r; j < r; j++) {
        check(r, j);
        check(-r, j);
      }
    }
    return dest;
  }
  const offsets = [
    1,
    -1,
    stride,
    -stride,
    stride + 1,
    stride - 1,
    -stride - 1,
    -stride + 1,
  ];
  const edges = new Uint8Array(open.length),
    tested = new Uint8Array(open.length);
  function route(a, b) {
    b = nearest(b);
    if (!b || !free(...a)) return [];
    if (clear(a, b)) return [b];
    const dist = (p) => Math.hypot(p[0] - b[0], p[1] - b[1]);
    // A straight-line estimate pulls searches toward the middle of the
    // river. Include the shortest possible detour through a bridge opening.
    const viaBridge = (p) => {
      if ((p[0] - river.x) * (b[0] - river.x) >= 0) return dist(p);
      let best = Infinity;
      for (const z of river.crossings) {
        const d = (q) =>
          Math.hypot(
            q[0] - river.x,
            Math.max(0, Math.abs(q[1] - z) - river.halfWidth),
          );
        best = Math.min(best, d(p) + d(b));
      }
      return best;
    };
    const start = key(...a),
      seen = new Map(),
      queue = [];
    // Binary min-heap. Improved routes supersede older entries by identity.
    function push(node) {
      seen.set(node.h, node);
      let i = queue.length;
      while (i) {
        const parent = (i - 1) >> 1;
        if (queue[parent].score <= node.score) break;
        queue[i] = queue[parent];
        i = parent;
      }
      queue[i] = node;
    }
    function pop() {
      const next = queue[0],
        tail = queue.pop();
      if (queue.length) {
        let i = 0;
        while (i * 2 + 1 < queue.length) {
          let j = i * 2 + 1;
          if (j + 1 < queue.length && queue[j + 1].score < queue[j].score) j++;
          if (queue[j].score >= tail.score) break;
          queue[i] = queue[j];
          i = j;
        }
        queue[i] = tail;
      }
      return next;
    }
    push({ h: start, cost: 0, score: 0, p: a });
    let best = start,
      remaining = dist(a);
    while (queue.length) {
      const node = pop(),
        { h, p } = node;
      if (seen.get(h) !== node) continue;
      const gap = dist(p);
      if (gap < remaining) {
        remaining = gap;
        best = h;
      }
      if (gap < step * 0.75 && clear(p, b)) {
        best = h;
        break;
      }
      for (let i = 0; i < 8; i++) {
        const j = h + offsets[i],
          bit = 1 << i;
        if (!passable(j)) continue;
        const q = coord(j);
        const cost =
          node.cost +
          (h === start
            ? Math.hypot(q[0] - p[0], q[1] - p[1])
            : step * (i < 4 ? 1 : Math.SQRT2));
        if ((seen.get(j)?.cost ?? Infinity) <= cost + 1e-7) continue;
        if (h === start) {
          if (!clear(p, q)) continue;
        } else {
          if (!(tested[h] & bit)) {
            tested[h] |= bit;
            if (clear(p, q)) edges[h] |= bit;
          }
          if (!(edges[h] & bit)) continue;
        }
        // Small heuristic weight keeps longer cross-country clicks responsive.
        push({ h: j, from: h, p: q, cost, score: cost + 1.16 * viaBridge(q) });
      }
    }
    const path = [];
    for (let i = best; i !== start; i = seen.get(i).from)
      path.unshift(seen.get(i).p);
    if (clear(seen.get(best).p, b)) path.push(b);
    const out = [];
    let p = a;
    while (path.length) {
      let j = path.length - 1;
      while (j > 0 && !clear(p, path[j])) j--;
      out.push((p = path[j]));
      path.splice(0, j + 1);
    }

    return out;
  }
  return { free, route, clear, nearest };
}
