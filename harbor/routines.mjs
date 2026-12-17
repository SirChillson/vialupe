import { shortestTurn } from "./navigation.mjs";

// Each stop includes the time spent at work and the direction to face.
// Routes run on elapsed time. Selecting someone pauses them immediately,
// keeping the observed interaction location valid through the next tick.
export const rounds = {
  Kore: {
    speed: 1.24,
    stops: [
      [1.82, 8.97, 0.3, 1.55],
      [-2.62, 8.93, 3.2, -1.38],
      [-1.34, 5.62, 2.2, -2.69],
      [2.17, 4.11, 1.2, 0],
      [5.97, 9.31, 3.7, 0],
    ],
  },
  Doros: {
    speed: 1.31,
    stops: [
      [4.11, -2.38, 2.1, -1.94],
      [0.88, -0.63, 1, -1.37],
      [-1.43, 0.16, 4.1, -0.96],
      [0.68, -1.53, 1.54, 0.78],
    ],
  },
  Phaon: {
    speed: 1.47,
    stops: [
      [9.21, 1.28, 0.2, 1.57],
      [13.34, 2.36, 0.46, 1.31],
      [19.73, 1.74, 2.23, 2.67],
      [24.58, 5.23, 0.4, 0],
      [21.7, 10.39, 5, 0],
      [22.79, 1.02, 0.7, -1.56],
      [15.42, 2.41, 0.4, -1.6],
    ],
  },
  Cleo: {
    speed: 1.21,
    stops: [
      [41.26, -8.62, 3.4, Math.PI],
      [41.89, -5.69, 2.7, 1.5],
      [37.08, -3.44, 1, -1.2],
      [37.63, -8.31, 3.1, 2.71],
    ],
  },
  Simo: {
    speed: 1.54,
    stops: [
      [36.1, 5.32, 0.8, Math.PI],
      [36.54, -1.07, 1, 1.54],
      [44.43, 1.5, 3.17, 1.4],
      [37.18, 2.24, 0.8, 0],
      [38.74, 9.91, 5.8, 0.82],
    ],
  },
  Lydos: {
    speed: 1.28,
    stops: [
      [11, -32, 1.23, 0.62],
      [16.2, -30.58, 4.7, 0],
      [21, -34.92, 0.5, 1.24],
      [30, -36.52, 3.14, 1.57],
      [19.3, -33.47, 1.07, -1.67],
    ],
  },
  Thessa: {
    speed: 1.16,
    stops: [
      [47.61, 13.6, 2.51, 1.52],
      [48.62, 6.27, 0.88, 1.46],
      [57.71, 6.17, 0.4, 0],
      [58.66, 14.32, 4.19, -1.67],
      [57.31, 24.08, 2.95, -1.34],
      [50.07, 23.17, 1.33, Math.PI],
    ],
  },
  Melas: {
    speed: 1.42,
    stops: [
      [66.7, -28, 1.48, 1.48],
      [82.32, -27.96, 3.1, 1.91],
      [87.56, -31.69, 2.91, Math.PI],
      [82.53, -27.63, 0.35, -1.58],
    ],
  },
  Tima: {
    speed: 1.39,
    stops: [
      [33.67, 32, 0.41, -1.57],
      [22.3, 33.01, 2.7, 0],
      [17.57, 36.16, 2.3, -1],
      [24.12, 42.26, 0.62, 1.57],
      [38.14, 43.71, 4.9, 0.22],
    ],
  },
};
const gap = ([x, z], [u, v]) => Math.hypot(u - x, v - z);
const mix = ([x, z], [u, v], f) => [x + f * (u - x), z + f * (v - z)];

// A route vertex is a clearance hint, not a destination. Round its
// corner only if the entire replacement still fits through the gap.
function street(nav, points) {
  const nodes = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const a = points[i - 1],
      b = points[i],
      c = points[i + 1];
    const ab = gap(a, b),
      bc = gap(b, c),
      r = Math.min(0.78, 0.41 * ab, 0.41 * bc);
    if (r < 0.05) {
      nodes.push(b);
      continue;
    }
    const from = mix(b, a, r / ab),
      to = mix(b, c, r / bc);
    const arc = [from];
    for (let k = 1; k <= 6; k++) {
      const f = k / 6;
      arc.push(mix(mix(from, b, f), mix(b, to, f), f));
    }
    if (
      arc.every((p, j) => nav.clear(j ? arc[j - 1] : nodes.at(-1), p)) &&
      nav.clear(to, c)
    )
      nodes.push(...arc);
    else nodes.push(b);
  }
  nodes.push(points.at(-1));
  const lengths = [0];
  for (let i = 1; i < nodes.length; i++)
    lengths.push(lengths[i - 1] + gap(nodes[i - 1], nodes[i]));
  return {
    length: lengths.at(-1),
    at(d) {
      for (let i = 1; i < nodes.length; i++)
        if (lengths[i] > d)
          return mix(
            nodes[i - 1],
            nodes[i],
            (d - lengths[i - 1]) / (lengths[i] - lengths[i - 1]),
          );
      return nodes.at(-1);
    },
  };
}

// Commit to one side until the next work stop. Keeping the detour
// local to this trip avoids steering back and forth as the player moves.
function passBy(nav, start, walker, destination) {
  const d = gap(start, walker);
  if (d < 0.86 || d > 2.32 || gap(destination, walker) < 1.3) return;
  const dx = (walker[0] - start[0]) / d,
    dz = (walker[1] - start[1]) / d;
  const cross =
    (destination[0] - start[0]) * dz - (destination[1] - start[1]) * dx;
  const side = cross < 0 ? -1 : 1;
  for (const sign of [side, -side]) {
    const flank = (f) => [
      walker[0] + dx * f + sign * dz * 1.04,
      walker[1] + dz * f - sign * dx * 1.04,
    ];
    const before = flank(-0.54),
      after = flank(0.62);
    if (
      !nav.clear(start, before) ||
      !nav.clear(before, after) ||
      !nav.clear(after, destination)
    )
      continue;
    const path = street(nav, [start.slice(), before, after, destination]);
    let clear = true;
    for (let i = 0; i <= path.length; i += 0.071)
      if (gap(path.at(i), walker) < 0.88) {
        clear = false;
        break;
      }
    if (clear) return path;
  }
}

export function circuit(nav, { stops, speed }) {
  const legs = stops.map(([x, z], i) => {
    const [u, v] = stops[(i + 1) % stops.length];
    return street(nav, [[x, z], ...nav.route([x, z], [u, v])]);
  });
  let index = 0,
    distance = 0,
    wait = stops[0][2],
    pace = 0,
    detour = null;
  return (person, dt, player, held) => {
    const p = person.point,
      yaw = person.root.rotation.y;
    if (held) {
      pace = 0;
      return [0, yaw];
    }
    let leg = detour ?? legs[index];
    const me = [player.x, player.z],
      proximity = gap(me, p);
    if (
      !detour &&
      wait <= 0 &&
      proximity < 2.32 &&
      gap(me, leg.at(distance + proximity)) < 0.82
    ) {
      detour = passBy(nav, p, me, leg.at(leg.length));
      if (detour) {
        leg = detour;
        distance = 0;
      }
    }
    const face = (d) => {
      const [x, z] = leg.at(distance + d);
      return Math.atan2(x - p[0], z - p[1]);
    };
    const heading = face(0.42);
    // Look up from work before setting off. Give the shoulders a
    // fraction of a second to follow, then push off the planted foot.
    if (wait > 0) {
      wait -= dt;
      return [0, wait < 0.235 ? heading : stops[index][3]];
    }
    const remain = leg.length - distance;
    const turn = shortestTurn(yaw, heading);
    pace = Math.min(speed, pace + dt * 2.83, Math.sqrt(4.2 * remain));
    const step = Math.min(remain, pace * dt * Math.max(0, Math.cos(turn)));
    const next = leg.at(distance + step);
    if (gap(me, next) < 0.805 && gap(me, next) < proximity) {
      pace = 0;
      return [0, Math.atan2(player.x - p[0], player.z - p[1])];
    }

    distance += step;
    p[0] = next[0];
    p[1] = next[1];
    if (remain - step < 1e-6) {
      detour = null;
      distance = pace = 0;
      index = (index + 1) % stops.length;
      wait = stops[index][2];
    }
    return [step, heading];
  };
}
