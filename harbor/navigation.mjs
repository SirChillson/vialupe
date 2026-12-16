import {quay} from "./town.mjs";
// World units are metres. Obstacles include a pedestrian's clearance.
export const onLand = (x, z) =>
  (x >= -5.27 && x <= quay.east-.42 && z >= quay.north+.42 && z <= quay.south-.42) ||
  (x >= -9.76 && x <= -5 && Math.abs(z + 3.6) <= 0.91);
export const atSea = (x, z) => x >= -30 && x <= -8.17 && z >= -0.03 && z <= 17;
export function shortestTurn(a, b) {
  return Math.atan2(Math.sin(b - a), Math.cos(b - a));
}
export function pathfinder(blocks) {
  const step = 0.25,
    left=-11,top=quay.north-1,
    stride=Math.ceil((quay.east-left)/step)+2,
    rows=Math.ceil((quay.south-top)/step)+2;
  const key = (x, z) =>
    Math.round((x - left) / step) + stride * Math.round((z - top) / step);
  const coord = (i) => [
    (i % stride) * step + left,
    Math.floor(i / stride) * step + top,
  ];
  const free = (x, z) =>
    onLand(x, z) &&
    !blocks.some(([u, v, w, d]) =>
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
    for (const [cx, cz, w, d] of blocks) {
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
  // Precompute the walkable grid once for clicks inside walls and scenery.
  const open = new Set();
  for (let j = 0; j < rows * stride; j++) if (free(...coord(j))) open.add(j);
  // Cache links only for fixed grid vertices. The starting point can fall
  // anywhere in its cell and must always be checked at the exact coordinates.
  const links = new Map();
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
  function adjacent(h, p, initial) {
    if (!initial && links.has(h)) return links.get(h);
    const neighbors = [];
    for (const off of offsets) {
      const j = h + off;
      if (!open.has(j)) continue;
      const q = coord(j);
      if (clear(p, q))
        neighbors.push({
          j,
          p: q,
          length: Math.hypot(q[0] - p[0], q[1] - p[1]),
        });
    }
    if (!initial) links.set(h, neighbors);
    return neighbors;
  }
  function route(a, b) {
    if (free(...b) && clear(a, b)) return [b];
    if (!free(...b)) {
      let closest = Infinity,
        target = b;
      for (const k of open) {
        const [x, z] = coord(k),
          d = (x - b[0]) ** 2 + (z - b[1]) ** 2;
        if (d < closest) {
          closest = d;
          target = [x, z];
        }
      }
      b = target;
    }
    const dist = (p) => Math.hypot(p[0] - b[0], p[1] - b[1]);
    const start = key(...a),
      queue = [start],
      seen = new Map([[start, { cost: 0, score: 0, p: a }]]);
    let best = start;
    // A* with an accessible fallback for clicks inside props.
    while (queue.length) {
      let k = 0;
      for (let i = 1; i < queue.length; i++)
        if (seen.get(queue[i]).score < seen.get(queue[k]).score) k = i;
      const h = queue[k];
      queue[k] = queue[queue.length - 1];
      queue.pop();
      const node = seen.get(h);
      if (dist(node.p) < dist(seen.get(best).p)) best = h;
      if (dist(node.p) < step * 0.75) break;
      for (const { j, p, length } of adjacent(h, node.p, h === start)) {
        const cost = node.cost + length;
        if ((seen.get(j)?.cost ?? Infinity) <= cost + 1e-7) continue;
        if (!seen.has(j)) queue.push(j);
        seen.set(j, { from: h, p, cost, score: cost + dist(p) });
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
  return { free, route, clear };
}
