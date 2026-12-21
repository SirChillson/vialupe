import {
  cues,
  scores,
  spliceLoop,
  beds,
  surface,
  falloff,
} from "./catalog.mjs";
import { quay, arch } from "../town.mjs";

const soften = (param, v, t, time = 0.035) => param.setTargetAtTime(v, t, time);
function positionAt(node, { x, y, z }, t, first = false) {
  if (!node.positionX) return node.setPosition(x, y, z);
  for (const [param, value] of [
    [node.positionX, x],
    [node.positionY, y],
    [node.positionZ, z],
  ]) {
    if (first) param.setValueAtTime(value, t);
    else soften(param, value, t);
  }
}

// One graph for the whole client. No audio clock feeds game state.
export function engine(context) {
  const output = context.createGain();
  output.connect(context.destination);
  const buses = {};
  for (const name of ["music", "ambience", "effects", "interface"]) {
    const bus = context.createGain();
    bus.connect(output);
    buses[name] = bus;
  }
  let levels,
    score = "aegean",
    nextUpdate = -1,
    nextCall = 4,
    previousHalf,
    lastStep = -1;
  const ear = { x: 0, y: 1.45, z: 0 };
  const bank = new Map(),
    voices = new Map();
  function mix(value) {
    levels = value;
    const now = context.currentTime;
    soften(output.gain, levels.muted ? 0 : 0.88, now, 0.012);
    for (const [key, bus] of Object.entries(buses))
      soften(bus.gain, (levels[key] / 100) ** 1.6, now, 0.018);
    nextUpdate = -1;
  }
  function load(file, loop) {
    let entry = bank.get(file);
    if (entry && (!entry.retry || entry.retry > context.currentTime))
      return entry;
    entry = {};
    bank.set(file, entry);
    fetch("./audio/" + file + ".mp3")
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText);
        return res.arrayBuffer();
      })
      .then((bytes) => context.decodeAudioData(bytes))
      .then((buffer) => {
        if (loop) entry.region = spliceLoop(buffer, loop);
        entry.buffer = buffer;
        nextUpdate = -1;
      })
      .catch((e) => {
        entry.retry = context.currentTime + 45;
        console.warn("Audio unavailable", file, e);
      });
    return entry;
  }
  function route(bus, position) {
    if (!position) return buses[bus];
    const node = context.createPanner();
    node.panningModel = "equalpower";
    // Distance is shaped by each emitter's audible radius.
    node.rolloffFactor = 0;
    positionAt(node, position, context.currentTime, true);
    node.connect(buses[bus]);
    return node;
  }
  function sound(key, point, volume = 1, channel = "effects", speed = 1) {
    if (!levels?.[channel] || levels.muted || context.state !== "running")
      return;
    const { buffer } = load("foley");
    if (!buffer) return; // Never replay a late cast or step.
    const [offset, length, level] = cues[key];
    const src = context.createBufferSource(),
      gain = context.createGain();
    const dest = route(channel, point);
    src.buffer = buffer;
    src.playbackRate.value = speed * (0.945 + 0.11 * Math.random());
    gain.gain.value = level * volume * (point ? falloff(ear, point, 3, 20) : 1);
    src.connect(gain).connect(dest);
    src.onended = () => {
      gain.disconnect();
      if (point) dest.disconnect();
    };
    const second =
      ["stone", "wood", "earth"].includes(key) && Math.random() < 0.5;
    src.start(0, offset + Number(second), length);
  }
  function sustain({ key, id = key, position, volume }, music) {
    const { buffer, region } = load(key, music || {});
    if (!buffer) return false;
    let voice = voices.get(id);
    const now = context.currentTime;
    if (!voice) {
      const src = context.createBufferSource(),
        gain = context.createGain();
      src.buffer = buffer;
      src.loop = true;
      src.loopStart = region.loopStart;
      src.loopEnd = region.loopEnd;
      gain.gain.value = 0;
      const dest = route(music ? "music" : "ambience", position);
      src.connect(gain).connect(dest);
      src.onended = () => {
        gain.disconnect();
        if (position) dest.disconnect();
      };
      src.start(
        0,
        music
          ? 0
          : region.loopStart +
              Math.random() * (region.loopEnd - region.loopStart),
      );
      voice = { src, gain, dest, music };
      voices.set(id, voice);
    }
    voice.keep = true;
    if (position) positionAt(voice.dest, position, now);
    if (voice.volume !== volume) {
      soften(voice.gain.gain, volume, now, music ? 0.56 : 0.14);
      voice.volume = volume;
    }
    return true;
  }
  function ambience(player, night, fires) {
    const now = context.currentTime;
    for (const v of voices.values()) v.keep = false;
    const track = scores[score];
    if (track && (levels.music || voices.has("music:" + score))) {
      if (
        !sustain(
          { key: track.file, id: "music:" + score, volume: track.gain },
          track,
        )
      ) {
        // Keep the current music until the next track has decoded.
        for (const voice of voices.values()) if (voice.music) voice.keep = true;
      }
    }
    if (levels.ambience) {
      for (const bed of beds(ear, night, fires))
        if (bed.volume > 0) sustain(bed);
      if (now >= nextCall) {
        const coast = player.x < 8;
        const creak = coast && Math.random() < 0.35;
        if (creak || night < 0.4) {
          sound(
            creak ? "creak" : coast ? "gull" : "bird",
            {
              x: coast
                ? Math.min(player.x - 3, quay.west - 2)
                : player.x + Math.random() * 16 - 8,
              y: creak ? 1 : player.y + 5,
              z: player.z + Math.random() * 18 - 9,
            },
            creak ? 1 : 1 - night,
            "ambience",
          );
        }
        nextCall = now + 12 + Math.random() * 20;
      }
    }
    for (const [id, v] of voices) {
      if (v.keep) continue;
      soften(v.gain.gain, 0, now, v.music ? 0.56 : 0.14);
      v.src.stop(now + (v.music ? 3.5 : 0.9));
      // The outgoing source retains its buffer through the fade.
      // Don't keep every past score decoded for the rest of the visit.
      if (v.music) bank.delete(v.music.file);
      voices.delete(id);
    }
  }
  function update(position, camera, lights, motion, grounded) {
    if (!levels || levels.muted || context.state !== "running") return;
    const now = context.currentTime;
    if (now >= nextUpdate) {
      const first = previousHalf === undefined;
      nextUpdate = now + 0.04;
      const listener = context.listener;
      Object.assign(ear, {
        x: position.x,
        y: position.y + 1.45,
        z: position.z,
      });
      positionAt(listener, ear, now, first);
      // Project camera forward onto the ground. Zoom and roof avoidance
      // must not pull the listener away from the character.
      const e = camera.matrixWorld.elements;
      const length = Math.hypot(e[8], e[10]) || 1;
      if (listener.forwardX) {
        soften(listener.forwardX, -e[8] / length, now);
        soften(listener.forwardZ, -e[10] / length, now);
      } else
        listener.setOrientation(-e[8] / length, 0, -e[10] / length, 0, 1, 0);
      load("foley");
      ambience(position, lights.night.value, lights.fires);
    }
    const half = Math.floor(motion.phase * 2);
    if (
      grounded &&
      previousHalf !== undefined &&
      half !== previousHalf &&
      motion.blend > 0.4 &&
      now - lastStep > 0.19
    ) {
      sound(
        surface(position.x, position.z),
        null,
        motion.blend * (0.79 + motion.run * 0.27),
      );
      lastStep = now;
    }
    previousHalf = half;
  }
  // Tones have an exact onset even while fetched assets are loading.
  function tone(dest, hz, end, volume, length, delay = 0, type = "sine") {
    const start = context.currentTime + delay,
      osc = context.createOscillator(),
      env = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(hz, start);
    osc.frequency.exponentialRampToValueAtTime(end, start + length);
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(volume, start + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(env).connect(dest);
    osc.start(start);
    osc.stop(start + length + 0.01);
  }
  function ring(mask, soft = false) {
    if (context.state !== "running") return;
    const dest = route("effects", { x: arch[0], y: 2.6, z: arch[1] });
    for (let i = 0; i < 4; i++) {
      if (!(mask & (1 << i))) continue;
      for (const [ratio, vol, tail] of [
        [1, 0.12, 1.4],
        [2.014, 0.048, 0.61],
        [3.8, 0.022, 0.24],
      ]) {
        const hz = [392, 493.88, 587.33, 783.99][i] * ratio;
        tone(
          dest,
          hz,
          hz,
          soft ? vol * 0.32 : vol,
          soft ? 0.1 : tail,
          0.058 * i,
        );
      }
    }
  }
  function impact(key, point) {
    if (context.state !== "running") return;
    if (key !== "grunt") return sound(key, point);
    const dest = route("effects", point);
    tone(dest, 127, 58, 0.067, 0.33, 0, "sawtooth");
    tone(dest, 86, 47, 0.07, 0.32, 0, "sawtooth");
  }
  return {
    update,
    ring,
    impact,
    mix,
    sound,
    setMusic(id) {
      if ((id === null || Object.hasOwn(scores, id)) && score !== id) {
        score = id;
        nextUpdate = -1;
      }
    },
  };
}
