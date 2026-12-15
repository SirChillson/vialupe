// Presentation only. The simulation owns collision, timing and the tile saved to disk.
const tileDistance = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z));
const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi));
const TAU = 2 * Math.PI;
export const STRIDE = 1.28; // World distance between two landings of the same foot.

export class Motion {
  constructor() {
    this.yaw = -0.13;
  }

  // A command replaces the path. Ticks consume that same array in place.
  // Keep the waypoints for drawing even if a frame spans a simulation tick.
  plan(s, phase) {
    if (s.zone !== this.zone) {
      this.zone = s.zone;
      this.x = s.x;
      this.z = s.z;
      this.distance = this.weight = 0;
      this.route = null;
    }
    if (this.route === s.path) return;
    this.route = s.path;
    this.points = [...s.path];
    this.start = s.t + phase;
    this.from = { x: this.x, z: this.z };
    this.index = this.consumed = 0;

    // A reversal or stop may have to pass back through the last confirmed tile.
    const next = this.points[0];
    if (!next || tileDistance(this, next) > 1 + 1e-6) this.points.unshift({ x: s.x, z: s.z });
    const length = tileDistance(this, this.points[0]) + this.points.length - 1;
    // Start now, distributing a partial first tick over the walk. A late click
    // must never compress a whole step into the few ms before the next tick.
    this.rate = s.path.length ? clamp(length / (s.path.length - phase), 0.8, 1.25) : 1.25;
  }

  sample(s, phase, dt, target) {
    this.plan(s, phase);
    const progress = Math.max(0, (s.t + phase - this.start) * this.rate);
    const oldDistance = this.distance;
    let heading;
    while (this.index < this.points.length) {
      const end = this.points[this.index];
      const span = tileDistance(this.from, end);
      const f = span ? clamp((progress - this.consumed) / span, 0, 1) : 1;
      const x = this.from.x + (end.x - this.from.x) * f;
      const z = this.from.z + (end.z - this.from.z) * f;
      const step = Math.hypot(x - this.x, z - this.z);
      if (step > 1e-8) heading = Math.atan2(x - this.x, z - this.z);
      this.distance += step;
      this.x = x;
      this.z = z;
      if (f < 1) break;
      this.from = end;
      this.consumed += span;
      this.index++;
    }
    this.moving = this.distance > oldDistance + 1e-8;
    if (heading == null && target) heading = Math.atan2(target.x - this.x, target.z - this.z);
    if (heading != null) {
      const delta = heading - this.yaw;
      this.yaw += Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-dt * 18));
    }
    this.weight = clamp(this.weight + dt * (this.moving ? 8 : -6), 0, 1);
    this.cycle = (this.distance / STRIDE) % 1;
    this.swing = Math.cos(this.cycle * TAU) * this.weight;
    this.bob = -(0.014 + 0.033 * Math.cos(this.cycle * TAU * 2)) * this.weight;
  }
}

// The stance foot travels backwards relative to the hip at walking speed.
// On the return stroke it clears the ground and bends the knee.
export function footPose(motion, index) {
  const phase = (motion.cycle + index * 0.5) % 1;
  const swing = phase >= 0.5;
  const t = (phase % 0.5) * 2;
  const travel = swing ? -Math.cos(Math.PI * t) : 1 - 2 * t;
  const lift = swing ? Math.sin(Math.PI * t) ** 2 : 0;
  const z = travel * STRIDE * 0.25 * motion.weight;
  const drop = 0.71 + motion.bob - lift * 0.145 * motion.weight;
  const bend = Math.acos(Math.min(1, Math.hypot(z, drop) / 0.748));
  const hip = -Math.atan2(z, drop) - bend;
  const knee = 2 * bend;
  return { hip, knee, ankle: -hip - knee + lift * 0.33 * motion.weight };
}
