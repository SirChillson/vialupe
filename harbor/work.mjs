import { act, workPlan } from "./livelihood.mjs";
import { succeeds } from "./skill-check.mjs";

// A session starts at local tick zero, even after restoring long-term XP and
// shoal time. Work in flight is intentionally transient. Call start only after
// a confirmed arrival and cancel before accepting a different destination.
export function workClock(s, rng = Math.random) {
  let job = null,
    beat = 0;
  // The haul needs a result before the final tick. Keep the same draw on
  // cancellation so interrupting an empty cast can't save bait and reroll.
  const casts = new Map();
  function planFor({ type, id, station }) {
    return workPlan(s, type, id, station);
  }
  function start(request, at = beat) {
    // Accept the original spot/dish selectors as well as simulation commands.
    const { spot, dish, once = false, station } = request;
    const type = spot ? "catch" : dish ? "cook" : request.type;
    const id = spot || dish || request.id;
    const command = { type, id, station };
    const { error, skill, tool, ticks } = planFor(command);
    if (error) return { error };
    job = {
      command,
      skill,
      once,
      tool,
      start: at,
      ticks,
      spot: type === "catch" ? id : null,
      dish: type === "cook" ? id : null,
    };
    return {};
  }
  function cancel() {
    job = null;
  }
  function invalid() {
    if (!job) return;
    const plan = planFor(job.command);
    if (job.tool !== plan.tool)
      return job.skill + " gear changed. Start again.";
    return plan.error;
  }
  function advance(now) {
    const events = [];
    while (beat < now) {
      beat++;
      s.tick++;
      if (!job) continue;
      const { spot, once, command, ticks } = job;
      const elapsed = beat - job.start;
      if (spot && elapsed === Math.max(1, Math.floor(ticks / 2))) {
        const plan = planFor(command);
        if (!plan.error && plan.tool === job.tool) {
          if (!casts.has(spot)) casts.set(spot, rng());
          job.hooked = succeeds(plan, casts.get(spot));
        }
      }
      if (elapsed < ticks) continue;
      const error = invalid();
      const result = error
        ? { error }
        : act(s, command, () => casts.get(spot) ?? rng());
      if (!result.error && spot) casts.delete(spot);
      const reason = result.error || invalid();
      if (once || reason) cancel();
      else {
        job.start = beat;
        job.hooked = undefined;
      }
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
