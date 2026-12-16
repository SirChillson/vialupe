import { act, gear, duration, requirement } from "./livelihood.mjs";

// A session starts at local tick zero, even after restoring long-term XP and
// shoal time. Work in flight is intentionally transient. Call start only after
// a confirmed arrival and cancel before accepting a different destination.
export function workClock(s) {
  let job = null,
    beat = 0;
  function start({ spot, dish, once = false }, at = beat) {
    const error = requirement(s, spot, dish);
    if (error) return { error };
    job = {
      spot,
      dish,
      once,
      tool: spot && gear(s, spot),
      start: at,
      ticks: duration(s, spot, dish),
    };
    return {};
  }
  function cancel() {
    job = null;
  }
  function invalid() {
    if (!job) return;
    if (job.spot && gear(s, job.spot) !== job.tool)
      return "Fishing gear changed. Cast again.";
    return requirement(s, job.spot, job.dish);
  }
  function advance(now) {
    const events = [];
    while (beat < now) {
      beat++;
      s.tick++;
      if (!job || beat < job.start + job.ticks) continue;
      const { spot, dish, once } = job;
      const error = invalid();
      const result = error
        ? { error }
        : act(
            s,
            spot ? { type: "catch", id: spot } : { type: "cook", id: dish },
          );
      const reason = result.error || invalid();
      if (once || reason) cancel();
      else job.start = beat;
      events.push({ ...result, finished: !job, reason: spot ? reason : null });
    }
    return events;
  }
  function progress(now) {
    return job ? Math.max(0, Math.min(1, (now - job.start) / job.ticks)) : 0;
  }
  return {
    start,
    cancel,
    advance,
    progress,
    invalid,
    get job() {
      return job;
    },
  };
}
