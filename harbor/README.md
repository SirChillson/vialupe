# Obol harbor study

[Progression and roadmap](ROADMAP.md) · [Required end-of-session review](AGENTS.md)

Visit `/test/` with WebGL 2 enabled. Run `npm ci`, then `npm start` for the Eleventy development server. Use `npm test` for the Node checks and `npm run build` to refresh the tracked site, including both separate bundles.

This is an independent movement and interaction prototype. It shares the self-hosted fonts and Three.js dependency with Obol. Quest progress, the last 34 entries of conversation history and a local purse belong only to TEST. It cannot access the main game’s accounts or inventory. The local profile uses `obol.port.player.v2`. The first session imports legacy appearance and oracle saves. Append to the catalogs or migrate indices to preserve selections.

- `main.mjs` connects the renderer, controls, dialogue, wardrobe and skiff.
- `travel.mjs` owns shore movement and confirms interactions on a 600 ms clock. `navigation.mjs` handles static clearance and routing.
- `pointer.mjs` distinguishes taps, menus and camera gestures. `picker.mjs` converts a screen hit to an ordered list of actions. The first entry is the default.
- `view.mjs` controls free orbit and keeps the lens above nearby roofs and terrain. `chart.mjs` paints the chart from registered locations and maps input back to world coordinates.
- `stories.mjs` contains conversation and examine text.
- `port.mjs` places scenery, local residents and obstacles. Coordinates are metres on the XZ plane with Y up. A three-element obstacle describes a circle and a four-element obstacle describes a rectangle with half-extents. Include clearance in both.
- `citizen.mjs` builds each avatar from the same joint hierarchy. The animation takes elapsed seconds and distance traveled per rendered frame. The client passes the change in cumulative distance along the route, including corners, to animate each frame.
- `characters/grip.mjs` fits fingers around a shaft. After `animate` and the arm pose, call `actor.grip(side, axis, radius)` with `"left"` or `"right"`, a world direction pointing toward the thumb and a fixed handle radius in metres. Place the prop origin at the returned point. Each distinct radius caches a pose. Stop calling it to release the hand.
- `characters/melee.mjs` poses the shield from elbow to wrist. In `arms.mjs` the grip is toward the rim at negative local X, the adjustable strap sits on positive X and the face points along +Z. Keep the strap separate when batching equipped gear. Check all three builds through carry, guard, a simultaneous slash and block, then recovery with `node --test harbor/combat.test.mjs`. Damage and block rolls belong to `combat.mjs`.
- `characters/angling.mjs` samples poses from continuous work progress. `fishing.mjs` attaches tackle, samples the sea and shows the catch using `itemModel`. The work clock remains responsible for inventory and XP. Both hands are occupied during fishing, so the equipped torch is hidden until fishing stops.
- `wind.mjs` shares the weather clock with grass and clouds. Mark cloth with `hang` before batching. Supply the pinned height in batch coordinates or a function returning each vertex’s signed movement weight. Use zero on rigid edges. Include the sewn trim with the cloth.
- `shapes.mjs` builds and batches vertex-colored geometry. Batch the static parts of each joint before attaching articulated children.
- `tide.mjs` owns the water surface, reflections, boats and wake. Keep the JS wave coefficients in sync with the shader. Boat motion samples the heights at the bow, stern and sides. Sailing is limited to the demonstration bay.
- `illumination.mjs` supplies flames, oil lanterns and windows. Register moving emitters **after** batching their host. Six nearby lights share a budget and the torch has its own light. The water and sky use the same night blend.
- `src/test/` contains the page and responsive controls. Edit source files and rebuild instead of hand-editing `_site/test`.

Use the moon beside the chart to check night lighting. Click the pitch torch in the bag to equip it, then click it in Equipment to put it away. Saves preserve equipment and start each visit in daylight. Existing profiles get one torch, equipped if the bag is full.

For a visual check, rotate each frame and build during idle, walking and running. Save and reload, try a different appearance and cancel. Walk around the fountain, talk to the fish seller, board the skiff, sail into the bay and return. Check portrait and landscape framing as well as the desktop view.

## Building inside the valley

The old quay is the origin. Follow the paired dolphins to the fountain, turn north along the standards for Hermes or go straight through the workshops to the eastern gate. Both coastal lanes meet the inland roads outside the walls. The two river crossings form a long circuit through the eastern wilderness. The stone bridge serves timber and the old sanctuary. The plank bridge links the vineyards and the camp.

Use the named clearings in `grounds` in `town.mjs` before expanding the boundary. Each entry is a center and a clear radius in metres. The following uses are suggestions for future content.

| Area | Space for future play |
| --- | --- |
| Quay and shipyard | Fishing, cargo and ship repair |
| Workshops and palaestra | Metalwork, pottery and combat practice |
| Pharos and the north road | Coastal encounters and lookout quests |
| Timber yard and pine grove | Woodcutting and foraging |
| Grain mill, vineyard and olive estate | Harvesting, pressing, milling and deliveries |
| Riverbank, copper pit, ruined sanctuary and camp | Mining, wilderness encounters and combat |

- Add gameplay targets with stable IDs and explicit approach points. Put collisions in the block list before constructing the pathfinder. The clearance checks in `world.test.mjs` use the actual scene. Update an activity floor deliberately when its content starts occupying it.
- `wards.mjs` builds city structures, `country.mjs` builds rural landmarks and `verges.mjs` places smaller details. Paths and crossings in `town.mjs` feed the ground, navigation and minimap. Use `floorY(x,z)` for anything that should follow the walkable surface, including the bridges. Use `terrainY` for the land beneath them.
- Keep trees and clutter outside road corridors. Use a lined planter in the city. Preserve room at either end of the bridge decks. `landscape.mjs` bakes surface colour and contact shadows once, groups grass spatially and animates it on the GPU.
- To add a walker, give a resident a route in `routines.mjs`. Each stop holds X, Z, pause in seconds and facing in radians. The resident starts at the first stop. Precomputed legs use the same navigator as the player. Conversation focus pauses movement. Keep scripted quest actors under the direction of `market.mjs`.

Run `node --test harbor/world.test.mjs` to check routes, reserved clearances, river crossings, NPC stops and interaction landings. In the browser, also walk to the south fishing spot, across both bridges and back via the gate. Check low and steep camera angles. Buildings remain solid when they come between the player and the lens.

## Harbor controls

Keep the world readable. Show the action through the character and the water. Keep skill icons and levels visible on the Skills tab and put XP in the hover text. Use the same tab positions across player panels. Dialogue temporarily takes over chat. `chat.mjs` groups repeated work results and handles the channel filters.

Use `bindIcon` in `pointer.mjs` for a primary action and a right-click or long-press menu. A shop displays its stock. To sell, open the context menu on a bag item while trading. A normal inventory click can check its value without committing a sale. On touch screens, tapping shop stock shows the price before purchase.

The circular chart still uses the top-down view. A future isometric chart should use the same harbor geometry and preserve click-to-travel.

## Sound

The speaker by the minimap opens the mixer. `audio/client.mjs` owns the single Web Audio context, starts it on a gesture and suspends it in hidden tabs. Levels and mute are local to this browser under `obol.port.sound.v1`. Audio can fail or be disabled without changing the simulation.

- `audio/catalog.mjs` lists tracks, short cues and ambient sources. Aegean Breeze is the owner-supplied exploration score. Its browser copy is a trimmed 160 kbps stereo MP3. The opening surf overlaps the tail for 1.55 seconds, then playback returns to the first pluck. The repeat period is 42 bars at 70 BPM (144 seconds). Keep the original WAVs outside the public site.
- For another track, add a compressed file to `src/test/audio/` and a score record with a unique file name, repeat period in seconds, overlap and gain. Leave at least the overlap length of audio after the period. Use `sound.setMusic(id)` on scene entry and restore `sound.setMusic("aegean")` on both normal exit and skip. Passing null fades to ambience. Never start music every tick.
- The listener follows the character and faces along the camera's horizontal view. Use world coordinates in metres. Give a new localized loop a stable ID, mono file key and near and far distances in `beds`. Full-sized flames automatically register with the lighting system. Beds are decoded on demand and fade out on exit. Keep global stereo beds such as wind unpositioned.
- The environmental beds and `cues.mp3` were synthesized for this build. Each short cue is [offset, duration, gain] in the mono bank. Walking and running are intentionally silent. Call `sound.play(key, {x, y, z})` at a visible event, or omit the point for a centered sound. Keep hit and catch outcomes on the existing game clock.
- Test with headphones. Turn at the fountain, walk onto a pier, cast, switch to night and equip a torch. Check mute, tab switching and a reload. Run `node --test harbor/audio.test.mjs` for loop edges, distances, cue timing and settings.

## The First Thing You Hear

Select Bion or the gold objective on the harbor screen. The northern bell arch, shrine and wine counter are registered world objects. A journey only opens an interaction on confirmed arrival. Bion offers the job, the player ties the bells, then a skippable scene waits for an explicit decision. No timer chooses a reply. Open the scroll tab to replay after the epilogue. Replaying clears this quest’s progress and the conversation log. The bag, XP, appearance and Breakfast for One persist. A paid ending can credit the purse only once.

- `oracle.mjs` contains the passages, branching replies and pure state transitions. Add a passage key with lines and choices. Spoken replies use the player's current appearance. Use an action for stage directions and attach an event only to an actual commitment. A new persistent stage needs a restore path, objective, entry passage and legal transitions. Fees derive from the ending so there is no second payment on a revisit.
- `director.mjs` presents passages, the journal and interactive challenges. The controller owns transient camera cues and unsent tablet edits. Closing a scene discards these, preserving accepted progress. The simulation is local. A server would need to own the session, validate the offered choices and world proximity, and persist the transition and payout together.
- `performance.mjs` runs one small portrait stage on a continuous clock. It clones the active character and shares the actor’s face geometry. A cue such as `b("Lovely.", "smile")` animates both views. Use `beat(text, "Bion", "startled")` for a silent reaction. Switching speakers and closing dialogue restore the resting pose.
- In `characters/expression.mjs` append new resting poses to `looks`. Their indices are saved as `expression` in player and resident recipes. Index zero preserves the original wry look for older saves. Add temporary reactions to `moods`. For staged movement use `actor.face.react("wary", weight)` with an absolute weight from 0 to 1. Return to 0 on exit or skip, then let dialogue take over.
- `market.mjs` builds the set and coordinates the staged actors. Make sure new landings and counter positions stay reachable. Test portrait, landscape and reduced motion. Run `node --test harbor/oracle.test.mjs` to check the paths, puzzles, costs and interruptions.

## Harbor trades and Breakfast for One

Select the ripples by the inner pier to use the free line. Follow the gold fish on the chart for a bonus. Take the catch to the grill, then eat a meal or sell it at the wine bar. Try Nikos, the spring and the fish stall in that order for one of the three breakfast outcomes. Open `/test/#builds` to inspect the same wardrobe across all three builds.

- `livelihood.mjs` contains item, recipe, gear, fishing and merchant definitions. Give new items permanent keys. Water coordinates describe the ripple and a separate walkable landing. Use `quote` for both display and payment. Exchanges run on a temporary bag so a failed transaction leaves all quantities intact.
- `item-art.mjs` defines shared material colors and coin stack thresholds. For each item key, add an illustration to `itemArt` in `goods.mjs` and a mesh builder to `models` in `pickups.mjs`. Draw within the 64-unit square, with highlights on the upper left. Check silhouettes at 32 pixels. Model the object resting on its side or base in metres, centered on XZ. The renderer batches, grounds, caches and adds a hit volume to the model. Test with `node --test harbor/{livelihood,world}.test.mjs`.
- `work.mjs` advances gathering and cooking on committed ticks. The session is temporary. Reloading never grants offline work. Stop or redirect before the next tick to cancel. `workshop.mjs` handles the panels and arrival. `worksites.mjs` handles props, markers, and hand attachments.
- `breakfast.mjs` supplies the conversations and journal objectives. The legal choices and one-time credit are in the simulation. Entrusted coins are quest state and cannot be spent at a shop.
- `profile.mjs` persists one snapshot of the local player. For network play move the clock, travel, proximity checks, stock, quest validation, payouts and item ownership to the server. Ground items currently belong to one save. They will need world IDs and ownership rules before players share a map.

### Skill checks and tuning

The health orb reads current HP and the Vitality cap from the same state as the combat tab. Keep it in sync through `refresh` for inventory actions and `combatRefresh` for damage, recovery and level changes. Combat has its own opposed accuracy and guard rolls in `combat.mjs`.

- For a new resource or dish, add a rule to `waters` or `recipes` in `livelihood.mjs`. Set the unlock `level`, starting percentage `base`, unmodified guaranteed level `mastery` above the unlock, `ticks`, `xp` and any `cost`. List compatible tools from weakest to strongest. A tool can have `work: { Fishing: { points: 4, ticks: -1 } }`. A station entry under an activity's `stations` accepts the same two modifiers. Pass its registered ID from the arrival handler.
- `skill-check.mjs` interpolates linearly from base to 100%, rounds to a whole percent, adds percentage points and clamps the result. Duration has a floor of one tick. The level gate always applies. Inspect a fishing spot or choose Recipe at the grill to see the current chance from `workPlan`.
- For a new skill, register it in `skills` and add an `activities` entry with its rules, output and result key. Configure any required tools, full-bag message, failure product or special reward. Start the clock with `{type, id, station, once}` on arrival. Add the matching result copy and visuals to the presenter. Keep rolls, costs and XP in the simulation.
- Every completed attempt spends its inputs. Only successes award XP. The cast animation previews a single draw during the haul. Canceling leaves that draw pending at the same spot for the session. Only completion settles the bag and advances successful catch counters. In multiplayer the server should keep the draw private and send the hook cue and final result.
- Run `node --test harbor/{skill-check,livelihood}.test.mjs` after tuning. Compare expected catches per minute using `100 × probability / ticks` at 600 ms per tick, before shoal bonuses. Check the time to a first meal as well as XP per minute.

## Adding an interaction

1. Give a new speaker a stable key in `residents` and a public name, role, opening line, examine line and question/answer pairs. Place them using `local` in `port.mjs`. The portrait uses the same model as the world. New fixtures can use `part` or `tag`. Batch their meshes separately from the street to let the picker distinguish objects.
2. For scenery, supply `examine` for instant feedback. Add `verb` and `lines` for an inspection after walking over. Set a `landing` for a specific side of a counter, or use `reach` for a circular approach. The default radius is 0.94 m. The distance includes the prop radius.
3. For a new action, register its verb, add an option in the picker and handle the committed event. Keep gameplay changes in the simulation. A new walk or action replaces the previous route and its pending event. Examine is informational and can be used while walking.

## Timing and boundaries

`createTravel(nav, targets)` accepts plain commands such as `{type:"act", id:"Thaleia", verb:"talk"}`. The target registry supplies positions, allowed verbs and landing information. Between commits, `view` projects the pending inputs using a continuous velocity profile. At each boundary the simulation replays the ordered inputs against `snapshot`, checks arrival and emits each completed action once. The renderer consumes those events and eases the avatar towards its heading. A long browser suspension pauses play.

The clock runs locally. For multiplayer, the server would own input ordering, tick time, target observations and range checks. The client would reconcile projections with acknowledged snapshots. NPC patrols, dialogue choices, appearance and skiff motion are still local. The existing Obol save format is untouched.

## Reusing a character

The editor, world player and residents all call the same factory. In a placement script, a new character needs only a parent and the selections that differ from the defaults.

```js
const baker = citizen(scene, { build: 2, face: 1, style: 2, outfit: 3, shoes: 2 })
baker.root.position.set(x, floorY(x,z), z)
baker.sockets.rightHand.add(bread)
baker.animate(timeSeconds, deltaSeconds, distanceMetres, running, waving)
```

- Add proportions, head parameters, outfit combinations and footwear to `characters/catalog.mjs`. An outfit combines an existing top, neck piece and bag. Residents can use the new combination immediately.
- `portrait.mjs` and `hair.mjs` use head-local millimetres around a shared eye line. `limbs.mjs` defines joint lengths and limb meshes in metres. `clothes.mjs` fits clothing to each body, including a border that moves with the pleated hem.
- `sculpt.mjs` builds arbitrary cross sections, ribbons and tapered paths with local vertex shading. These helpers are independent of character anatomy and can also form scenery pieces.
- `motion.mjs` solves the stride once per frame. A separate mutable motion state belongs to each actor. Pass it as `{motion}` in the factory's third argument to preserve stride while replacing an appearance. For new carries, use `motion.armCycle` in radians. Its cosine drives the left arm forward with the right leg. Running shortens ground contact, so using raw foot phase for the arms will make the hands lag behind the knees.
- `studio.mjs` lights the same avatar against a neutral background. The game camera continues to use the harbor lighting.

Run `node --test harbor/characters.test.mjs` for the part catalog, attachment points, foot contact, joint solver and frame-rate checks.

## Equipment, progression and banking

- Use `progression.mjs` for ranks and thresholds. Award XP via `gainXP`. Check the cap before presenting a next-level target. Tune activities with `node harbor/balance.mjs` and review the results against the [roadmap](ROADMAP.md).
- Define material requirements in `materials.mjs`. Use permanent item IDs, and a shared family key in `arsenal.mjs` when variants should recall a stance. The starter kit is an explicit grant list. For a new wearable, connect equipment validation, save restoration, the appropriate position in `fittings.mjs`, gear stats, icon, model and pose. Check two-handed swaps with a full bag.
- Moves select a contact type and training skill. `combat.mjs` snapshots an outgoing swing, checks the matching defense at contact and caps damage to remaining HP before awarding XP. Balanced distributes rounding remainders across the three melee skills. Keep the catalog and the character's thrust or cut in sync.
- `coffer.mjs` registers the quay bank. `workshop.mjs` opens the bank on confirmed arrival. `vault.mjs` validates transfers, quantities, tabs and placeholders. Only transfer commands cross that boundary. A future server must authorize the open station and close it on departure. Do not accept an inventory snapshot from the client.
- Run `node --test harbor/{foundation,combat,world}.test.mjs` when changing these systems. Test banking, a reload, withdrawal, re-equipping and a stance change during a swing.
