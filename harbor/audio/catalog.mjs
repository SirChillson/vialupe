import { spring, riverCenter, quay, bridge, inTown } from "../town.mjs";

// Bring back the opening wave under the tail. Return to the first pluck after 42 bars
// at 70 BPM. Leave room for the next wave to overlap the quiet cadence.
export const scores = {
  aegean: {
    file: "aegean",
    seconds: (42 * 4 * 60) / 70,
    overlap: 1.55,
    gain: 0.47,
  },
};

// Mono bank in seconds. Short margins isolate the transients from MP3 padding.
export const cues = {
  stone: [0, 0.45, 0.103],
  wood: [2, 0.45, 0.12],
  earth: [4, 0.45, 0.097],
  float: [6, 0.85, 0.12],
  net: [7, 0.85, 0.18],
  grill: [8, 0.85, 0.13],
  tap: [9, 0.3, 0.09],
  bird: [10, 1.65, 0.034],
  gull: [12, 1.7, 0.038],
  creak: [14, 1.75, 0.037],
  miss: [16, 0.6, 0.15],
  hit: [17, 0.6, 0.36],
  block: [18, 0.6, 0.38],
};
export const defaults = {
  music: 58,
  ambience: 70,
  effects: 72,
  interface: 55,
  muted: false,
};
export function settings(raw) {
  const result = { ...defaults };
  for (const name of Object.keys(result)) {
    const n = raw?.[name];
    if (name === "muted") result.muted = n === true;
    else if (Number.isFinite(n)) result[name] = Math.min(100, Math.max(0, n));
  }
  return result;
}

// Equal-power overlap. Bake once after decoding at the device's sample
// rate. The last sample then leads into the untouched loop start.
export function spliceLoop(buffer, { seconds, overlap = 0.65 } = {}) {
  const rate = buffer.sampleRate;
  const period = seconds
    ? Math.round(seconds * rate)
    : buffer.length - Math.round((overlap + 0.06) * rate);
  const n = Math.round(overlap * rate);
  if (period < n || period + n > buffer.length || n < 2)
    throw new RangeError("Invalid loop region");
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const x = buffer.getChannelData(ch);
    for (let i = 0; i < n; i++) {
      const angle = ((i / (n - 1)) * Math.PI) / 2;
      x[period + i] = x[period + i] * Math.cos(angle) + x[i] * Math.sin(angle);
    }
  }
  return { loopStart: n / rate, loopEnd: (period + n) / rate };
}

export function surface(x, z) {
  if (x < quay.west || (bridge(x, z) && z > 0)) return "wood";
  return inTown(x, z) || bridge(x, z) ? "stone" : "earth";
}

export function falloff(ear, source, near, far) {
  const d = Math.hypot(ear.x - source.x, ear.y - source.y, ear.z - source.z);
  const u = Math.max(0, Math.min(1, (far - d) / (far - near)));
  return u * u * (3 - 2 * u);
}

// A continuous frontage follows the closest point along the shore or
// river. This avoids overlapping identical voices along a long bank.
export function beds(ear, night, fires) {
  const { x, z } = ear;
  const inland = Math.min(1, Math.max(0, (x - 39) / 18));
  const result = [
    { key: "wind", volume: 0.026 + 0.026 * inland },
    { key: "crickets", volume: night * (0.012 + 0.034 * inland) },
  ];
  function emit(key, id, position, near, far, gain) {
    const volume = gain * falloff(ear, position, near, far);
    if (volume > 0.0001) result.push({ key, id, position, volume });
  }
  emit(
    "surf",
    "sea",
    { x: Math.min(x - 1, quay.west - 1), y: -0.6, z },
    5,
    27,
    0.094,
  );
  emit("current", "river", { x: riverCenter(z), y: -0.8, z }, 5, 19, 0.076);
  emit(
    "spring",
    "fountain",
    { x: spring[0], y: 1, z: spring[1] },
    2.2,
    12,
    0.079,
  );
  for (const [i, fire] of fires.entries()) {
    if (fire.handheld && !fire.active) continue;
    emit(
      "fire",
      "flame" + i,
      fire.position,
      1.6,
      7.4,
      fire.handheld ? 0.051 : 0.156,
    );
  }
  return result;
}
