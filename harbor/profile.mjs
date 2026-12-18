import { act, readLife, settle } from "./livelihood.mjs";
import { restore, endings } from "./oracle.mjs";

export const profileKey = "obol.port.player.v2";
export function profile(storage) {
  let saved = true;
  function load(key) {
    try {
      return JSON.parse(storage.getItem(key));
    } catch {
      saved = false;
      return null;
    }
  }
  const data = load(profileKey);
  const raw = data?.oracle ?? load("obol.port.oracle.v1");
  const oracle = restore(raw);
  const life = readLife(data?.life);
  if (!data) settle(life, endings[oracle.stage]?.fee);
  if (!life.issued) act(life, { type: "kit" });
  const result = {
    oracle,
    life,
    look: data?.look ?? load("obol.port.look.v1"),
    recent: Array.isArray(raw?.recent)
      ? raw.recent.filter((v) => typeof v === "string").slice(-34)
      : [],
    get saved() {
      return saved;
    },
    save() {
      try {
        storage.setItem(
          profileKey,
          JSON.stringify({
            look: result.look,
            life,
            oracle: { ...result.oracle, recent: result.recent },
          }),
        );
        saved = true;
      } catch {
        saved = false;
      }
      return saved;
    },
  };
  return result;
}
