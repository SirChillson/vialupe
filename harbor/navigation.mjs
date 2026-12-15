// World units are metres. Obstacles include a pedestrian's clearance.
export const onLand = (x, z) =>
  (x >= -5.27 && x <= 11.6 && z >= -10.75 && z <= 12.6) ||
  (x >= -9.76 && x <= -5 && Math.abs(z + 3.6) <= 0.91);
export const atSea = (x, z) => x >= -30 && x <= -8.17 && z >= -0.03 && z <= 17;
export function shortestTurn(a, b) {
  return Math.atan2(Math.sin(b - a), Math.cos(b - a));
}
export function pathfinder(blocks) {
  const step = 0.25,
    stride = 100;
  const key = (x, z) =>
    Math.round((x + 12) / step) + stride * Math.round((z + 12) / step);
  const coord = (i) => [
    (i % stride) * step - 12,
    Math.floor(i / stride) * step - 12,
  ];
  const free = (x, z) =>
    onLand(x, z) &&
    !blocks.some(([u, v, w, d]) =>
      d === undefined
        ? (x - u) ** 2 + (z - v) ** 2 < w * w
        : Math.abs(u - x) < w && Math.abs(v - z) < d,
    );
  const clear = (a, b) => {
    const n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 0.085);
    for (let i = 1; i <= n; i++)
      if (!free(a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n))
        return false;
    return true;
  };
  // Precompute the walkable grid once for clicks inside walls and scenery.
  const open = new Set();
  for (let j = 0; j < stride * stride; j++) if (free(...coord(j))) open.add(j);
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
      for (const off of [
        1,
        -1,
        stride,
        -stride,
        stride + 1,
        stride - 1,
        -stride - 1,
        -stride + 1,
      ]) {
        const j = h + off,
          p = coord(j),
          cost =
            node.cost +
            (Math.abs(off) === 1 || Math.abs(off) === stride
              ? step
              : step * Math.SQRT2);
        if (
          (seen.get(j)?.cost ?? Infinity) <= cost + 1e-7 ||
          !open.has(j) ||
          !clear(node.p, p)
        )
          continue;
        if (!seen.has(j)) queue.push(j);
        seen.set(j, { from: h, p, cost, score: cost + dist(p) });
      }
    }
    const path = [];
    for (let i = best; i !== start; i = seen.get(i).from)
      path.unshift(seen.get(i).p);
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
