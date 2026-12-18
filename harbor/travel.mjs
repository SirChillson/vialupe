// No DOM, renderer or system clock here. Commands use world metres and stable IDs.
// Each tick consumes an ordered input log. A read-only projection of that same
// log gives immediate feedback between commits, including on a mid-stride turn.
import { shortestTurn } from "./navigation.mjs";

export const BEAT = 600;
export const WALK = 1.64,
  RUN = 3.92;
export const pier = [-9.32, -3.075];
const BRAKE = 18,
  ACCEL = 21;
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const bearing = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
const blend = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// Trapezoidal velocity profile, triangular over short distances. Sample using
// absolute elapsed time, so neither corners nor dropped frames lose distance.
function itinerary(origin, path, speed, limit, start) {
  const steps = [];
  let length = 0,
    a = origin;
  for (const b of path) {
    const d = distance(a, b);
    if (d < 1e-7) continue;
    steps.push({ a, b, from: length, d });
    length += d;
    a = b;
  }
  if (!steps.length) return null;
  speed = Math.min(speed, Math.sqrt(2 * BRAKE * length));
  const peak = Math.min(
    limit,
    Math.sqrt((2 * length + (speed * speed) / ACCEL) / (1 / ACCEL + 1 / BRAKE)),
  );
  const ramp = Math.abs(peak - speed) / ACCEL;
  const cruise = Math.max(
    0,
    (length - ((speed + peak) * ramp) / 2 - (peak * peak) / (2 * BRAKE)) / peak,
  );
  const duration = ramp + cruise + peak / BRAKE;
  return { steps, length, speed, peak, start, ramp, cruise, duration };
}
function onPath(steps, distance) {
  const leg = steps.find((s) => distance < s.from + s.d);
  if (!leg) return steps.at(-1).b;
  return blend(leg.a, leg.b, (distance - leg.from) / leg.d);
}
function sample(route, now) {
  const { steps, length, start, duration, peak, ramp, cruise } = route;
  const t = (now - start) / 1000;
  let speed, d;
  if (t >= duration)
    return {
      point: steps.at(-1).b,
      speed: 0,
      d: length,
      heading: bearing(steps.at(-1).a, steps.at(-1).b),
    };
  if (t < ramp) {
    speed = route.speed + ((peak - route.speed) * t) / ramp;
    d = ((speed + route.speed) * t) / 2;
  } else if (t < ramp + cruise) {
    speed = peak;
    d = ((peak + route.speed) * ramp) / 2 + peak * (t - ramp);
  } else {
    speed = BRAKE * (duration - t);
    d = length - (speed * speed) / (2 * BRAKE);
  }
  const point = onPath(steps, d);
  return {
    point,
    speed,
    d,
    heading: bearing(point, onPath(steps, d + 0.11 * speed + 0.02)),
  };
}

function approach(nav, from, target) {
  const { point, reach = 0.94, landing } = target;
  if (landing) {
    const path = nav.route(from, landing);
    return distance(path.at(-1) ?? from, landing) < 0.19 ? path : null;
  }
  const dir = bearing(point, from);
  const candidates = [];
  if (
    distance(from, point) <= reach + 0.18 &&
    distance(from, point) > reach - 0.24
  )
    candidates.push(from);
  for (let k = 0; k < 20; k++) {
    const angle = dir + (Math.ceil(k / 2) * (k % 2 ? -1 : 1) * Math.PI) / 10;
    const spot = [
      point[0] + reach * Math.sin(angle),
      point[1] + reach * Math.cos(angle),
    ];
    if (nav.free(...spot)) candidates.push(spot);
  }
  // Check the last stretch to a speaker as well, so a nearby stall or
  // another resident can't serve as the conversation partner's stand-in.
  // Test cheap sight lines first. A single detour is normally enough.
  const reachable = candidates.filter(
    (spot) => target.solid || nav.clear(spot, blend(point, spot, 0.56)),
  );
  const direct = reachable.find((spot) => nav.clear(from, spot));
  if (direct) return [direct];
  for (const spot of reachable) {
    const path = nav.route(from, spot);
    if (distance(path.at(-1) ?? from, spot) <= 0.12) return path;
  }
  return null;
}

export function createTravel(nav, targets, point = [0, 0.29]) {
  let committed = {
    at: 0,
    point,
    heading: -0.05,
    speed: 0,
    metres: 0,
    running: false,
    route: null,
    action: null,
    focus: null,
  };
  let inputs = [],
    now = 0,
    prediction = committed;
  function sampleState(s, at) {
    if (!s.route) return { ...s, at };
    const { point, speed, d, heading } = sample(s.route, at);
    const face = s.action?.point;
    const turn = face ? shortestTurn(heading, bearing(point, face)) : 0;
    const weight = Math.max(0, 1 - (s.route.length - d) / 0.23);

    return {
      ...s,
      at,
      point,
      speed,
      metres: s.route.base + d,
      route: speed === 0 && at > s.route.start ? null : s.route,
      heading: heading + turn * weight,
    };
  }
  function plan(s, path, action, running = s.running) {
    let speed = s.speed;
    if (path.length)
      speed *= Math.max(
        0,
        Math.cos(shortestTurn(s.heading, bearing(s.point, path[0]))),
      );
    const route = itinerary(s.point, path, speed, running ? RUN : WALK, s.at);
    if (route) route.base = s.metres;
    return {
      ...s,
      action,
      running,
      route,
      speed: route ? speed : 0,
      focus: action?.id ?? null,
      heading: route
        ? bearing(s.point, path[0])
        : action
          ? bearing(s.point, action.point)
          : s.heading,
    };
  }
  function apply(s, input, observed) {
    switch (input.type) {
      case "pace": {
        if (typeof input.running !== "boolean") return null;
        if (!s.route) return { ...s, running: input.running };
        const path = s.route.steps
          .filter((leg) => leg.from + leg.d > s.metres - s.route.base + 1e-7)
          .map((leg) => leg.b);
        return plan(s, path, s.action, input.running);
      }
      case "walk":
        if (
          !Array.isArray(input.point) ||
          input.point.length !== 2 ||
          !input.point.every(Number.isFinite)
        )
          return null;
        return plan(s, nav.route(s.point, input.point), null);
      case "act": {
        const target = targets.get(input.id);
        if (!target?.verbs.includes(input.verb)) return null;
        const action = {
          id: input.id,
          verb: input.verb,
          point: observed,
        };
        const path = approach(nav, s.point, { ...target, point: observed });
        return path && plan(s, path, action);
      }
      case "stop":
        return plan(s, [], null);
      case "release":
        return { ...s, focus: null };
      default:
        return null;
    }
  }
  function send(input) {
    // Record the local simulation's observation, independent of later NPC
    // patrol movement after a redirect in the same beat.
    const observed =
      input.type === "act" ? targets.get(input.id)?.point.slice() : undefined;
    const next = apply(prediction, input, observed);
    if (!next) return false;
    // The navigation result is a local prediction. The tick reducer replays
    // the command itself, never a client-supplied route or arrival event.
    inputs.push({
      at: now,
      input: { ...input, point: input.point?.slice() },
      observed,
    });
    prediction = next;
    return true;
  }
  function advance(ms) {
    now += ms;
    const events = [];
    while (now + 1e-7 >= committed.at + BEAT) {
      const at = committed.at + BEAT;
      for (const entry of inputs) {
        committed = sampleState(committed, entry.at);
        committed = apply(committed, entry.input, entry.observed) ?? committed;
      }
      inputs = [];
      committed = sampleState(committed, at);
      if (!committed.route && committed.action) {
        const action = committed.action,
          target = targets.get(action.id);
        if (
          target &&
          distance(target.point, action.point) < 0.15 &&
          distance(committed.point, target.landing ?? target.point) <=
            (target.landing ? 0.2 : (target.reach ?? 0.94) + 0.2)
        )
          events.push({ ...action, tick: at / BEAT });
        else {
          committed.focus = null;
          events.push({ verb: "miss" });
        }
        committed.action = null;
      }
      prediction = committed;
    }
    prediction = sampleState(prediction, now);
    return events;
  }
  return {
    send,
    advance,
    respawn(point) {
      inputs = [];
      committed = { ...plan(committed, [], null), point: point.slice() };
      prediction = sampleState(committed, now);
    },
    get view() {
      return prediction;
    },
    get snapshot() {
      return committed;
    },
  };
}
