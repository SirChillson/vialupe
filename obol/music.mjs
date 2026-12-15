// Original plucked-string patterns. Scheduling on the audio clock keeps the
// music independent from combat ticks and frame rate.
const patterns = [
  [0, 7, 12, 15, 14, 7, 5, 7],
  [-2, 5, 10, 14, 12, 10, 5, 10],
  [-4, 3, 8, 12, 10, 8, 3, 7],
  [-5, 2, 7, 10, 14, 10, 9, 2],
];
const melodies = [
  [19, null, null, 17, 19, 22, null, null],
  [17, 15, 14, null, null, 12, 14, null],
  [15, null, 17, 19, null, null, 15, 12],
  [14, null, null, 10, 14, 12, 7, null],
];
export class Lyre {
  constructor(ctx) {
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.17;
    this.master.connect(ctx.destination);
    this.step = 0;
  }
  pluck(note, at, gain) {
    const { ctx } = this;
    const fundamental = 146.83 * 2 ** (note / 12);
    for (let [harmonic, power] of [
      [1, 1],
      [2, 0.35],
      [3, 0.15],
    ]) {
      const oscillator = ctx.createOscillator(),
        env = ctx.createGain();
      oscillator.frequency.value = fundamental * harmonic;
      env.gain.setValueAtTime(0.0001, at);
      env.gain.exponentialRampToValueAtTime(gain * power, at + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, at + 1.8 / harmonic);
      oscillator.connect(env);
      env.connect(this.master);
      oscillator.start(at);
      oscillator.stop(at + 1.9 / harmonic);
    }
  }
  update(enabled, under) {
    const now = this.ctx.currentTime;
    if (enabled !== this.enabled) {
      this.enabled = enabled;
      this.master.gain.setTargetAtTime(enabled ? 0.17 : 0, now, 0.08);
      this.next = now + 0.04;
    }
    if (!enabled) return;
    if (this.next < now) this.next = now + 0.04;
    while (this.next <= now + 0.4) {
      const bar = Math.floor(this.step / 8) % 4,
        beat = this.step % 8;
      if (!under || beat % 2 === 0)
        this.pluck(patterns[bar][beat] - (under ? 12 : 0), this.next, beat === 0 ? 0.4 : 0.17);
      if (this.step % 64 >= 32 && melodies[bar][beat] != null)
        this.pluck(melodies[bar][beat] - (under ? 12 : 0), this.next + 0.027, 0.22);
      this.step++;
      this.next += under ? 0.42 : 0.33;
    }
  }
}
