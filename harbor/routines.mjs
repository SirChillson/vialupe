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
export function circuit(nav, { stops, speed }) {
  const legs = stops.map(([x, z], i) => {
    const [u, v] = stops[(i + 1) % stops.length];
    return nav.route([x, z], [u, v]);
  });
  let index = 0,
    cursor = 0,
    wait = stops[0][2],
    pace = 0,
    blocked = 0;
  return (person, dt, player, held) => {
    const p = person.point;
    let heading = stops[index][3],
      moved = 0;
    if (held) {
      pace = 0;
      return [0, person.root.rotation.y];
    }
    if (wait > 0) wait -= dt;
    else {
      const goal = legs[index][cursor];
      if (goal) {
        const dx = goal[0] - p[0],
          dz = goal[1] - p[1],
          d = Math.hypot(dx, dz);
        heading = Math.atan2(dx, dz);
        const turn = shortestTurn(person.root.rotation.y, heading);
        pace = Math.min(speed, pace + dt * 4.1, Math.sqrt(7 * d));
        const step = Math.min(d, pace * dt * Math.max(0, Math.cos(turn)));
        const u = p[0] + Math.sin(heading) * step,
          v = p[1] + Math.cos(heading) * step;
        const gap = Math.hypot(player.x - u, player.z - v);
        if (
          gap < 0.71 &&
          gap < Math.hypot(player.x - p[0], player.z - p[1]) &&
          blocked < 1.93
        ) {
          pace = 0;
          blocked += dt;
          return [0, heading];
        }
        p[0] = u;
        p[1] = v;
        moved = step;
        if (gap > 1) blocked = 0;
        if (d - step < 1e-6) cursor++;
      }
      if (cursor === legs[index].length) {
        cursor = 0;
        index = (index + 1) % stops.length;
        pace = 0;
        wait = stops[index][2];
      }
    }
    return [moved, heading];
  };
}
