# Obol

## Playable brief

Build a classless, single-player RPG about making rent in a port where the gods take sides. Let a new arrival walk into the action, change their look, learn a trade, and settle a wine scandal in three materially different ways. Keep the cost of each choice visible and recoverable. Use a 600 ms beat for walking, gathering, attacks, and the single-tick window for perfect defense. Give the same player a reason to return to the port after beating its tax collector.

The first release is a short vertical slice. It uses local characters, fixed NPC prices, repeatable merchant commissions, four combat skills, five trades, four quests including customs, and one province with two additional scenes. It does not require an account or a game server. Allow WebGL 2 and site storage. Characters stay in the browser profile and origin that created them. A new slot is available under Settings → Switch character. The two extra slots use URL fragments #2 and #3.

## Run and test

From the repository root with Node 22 or newer, run `npm ci`, `npm test`, then `npm start`. Open `/obol/`. The shared site header links to that page next to Pirates. `npm run build` builds the entire site, including the game. `npm run game` refreshes just the bundle and dependency assets in an existing site build. Keep the tracked `_site` output in sync on each release.

The Eleventy hook bundles code with esbuild. The two font families and Three.js ship locally with their licenses. Models, icons, map art, sound effects, and the optional lyre score are generated from source. There are no remote runtime requests for game assets.

### First trip

- Select the portrait to change Aster's name, build, skin, hairstyle, and sash. Click Cassius and sign the register. The highlighted objective opens directions. The map lists destinations, including those outside the current camera view.
- Speak to Lyra at the west pier, catch sardines and use the cookfire beside Nysa. Milo pays for orders and Hanno stores items. Train Mining southeast of the bathhouse. Take both ores to the forge.
- For a false vintage, pick grapes in the south and use the press. Save five coins. For a stolen vintage, raid the customs barge. For an audit, visit Thalia and deal with the smuggler below the bathhouse.
- Get the bounty from the Harbor Guard. Take food and coins. Disengaging resets the encounter. Walk off the marked tiles or time your prayer.
- Drag to orbit and scroll to zoom. M opens the map, I the inventory, Q the journal, C appearance, P prayers. Escape closes a window or stops the current action. The six hotkeys are melee protection, ranged protection, magic protection, special, food, and cleanser.

### Tiberius timing

Count from engagement at tick 0. The first four impacts land on ticks 5, 10, 15 and 20. Styles cycle through melee, melee, magic, magic. Every third impact is Asset Seizure. At tick 12 the boss marks a 3 by 3 area around the player. Leave it by tick 15 or enable Ares while the countdown shows one tick remaining. A passive guard cannot stop that heavy attack. Ares wine locks Athena, which would otherwise protect against the next melee phase. Cleanse or change plans. A net can postpone the next hit by three ticks. Tests cover both passive and precise defense.

## Content workflow

- **Items and skills** live in `content.mjs`. Use stable IDs. Register each item with value, description, icon and any slot, effect, style or stat fields. Add an icon to `icons.mjs` or reuse one. Add a trade to `skills` and reference it from a gathering task, recipe or order. The level curve and XP events are shared.
- **Actors and locations** live in `province.mjs`. Add one record for each spawn, sharing a model and a matching combat template across copies. Add new appearance types to `actors.mjs`. The route solver, minimap and client consume the same placement records. Add solid scenery to both geometry and collision definitions. Run the reachability test for every spawn.
- **Quests** are step graphs in `content.mjs`. Register a start state in `fresh().journal` or use a choice's `start` field. A step points to a target and can require goods or a kill before returning to a named actor. To count only kills after acceptance, put `hunt` on the preceding choice. A choice may issue loot, change reputation, set a flag, start a follow-up or end the quest. Add path tests to `engine.test.mjs` and migrate existing saves when adding initial states. Avoid renaming live IDs.
- **Economy** uses one capacity-checked exchange for buying, selling, crafting, hand-ins, and equipping. Coins stack. Other quantities occupy individual slots even when internally counted by item. Merchant orders rotate independently per patron.
- **New verbs** belong in the simulation. Handle eligibility, range, cooldowns and costs in `engine.mjs`, expose the action in `main.mjs`, then add success, rejection, and save/resume tests. Use simulation ticks for persistent timers.

## Movement and rendering

The simulation commits one tile every 600 ms. The client captures each new route before the next tick can consume its first waypoint. `Motion` samples the route on each animation frame using the tick count and fractional time since the last tick. A click late in a tick spreads the timing difference across the route. The speed cap lets the final visual step of a short walk finish slightly after the logical arrival. Turning, stance, arm swing, and knee bend live entirely in the renderer. The camera and minimap follow the same fractional position.

Movement commands must replace the path array. A tick may shift entries off that array. For a correction from a future authoritative server, replace the predicted route with the corrected waypoints. Keep fractional positions out of collision, interactions, hit resolution and saves. The motion tests cover sampling at several frame rates, changes of destination, frame stalls, foot contact, and arrivals.

## Multiplayer boundary

`Game` owns serializable state and accepts commands. Its synchronous event sink drives presentation. No renderer, browser globals, wall clock, or asynchronous calls are needed by the simulation or content tables. The browser currently runs both the simulation and view, and saves version 1 JSON after commands and ticks. The UI and renderer read the current state directly.

Before networking, split actor state from shared province and mob state. Move the tick loop and validation to an authoritative host. Bind commands to authenticated actors, validate their shape, sequence and rate, queue them by server tick and broadcast snapshots and events. Replace local saves with versioned server persistence and transactionally resolve conflicts over shared loot, banking, and orders. Never import a browser save into a competitive economy as trusted state. The current game has no shared trading, PvP, authentication, cross-device sync or database.

## Release checks

Run all tests and a clean production build. Verify Via Lupe → Pirates → Obol link order, check the page and bundle responses, then exercise the creator, one quest branch, the map, a shop, reload, a combat block and ferry recovery in a browser. Inspect portrait and desktop layouts. Check local storage writes under the deployed origin. A private preview and production use different save data.
