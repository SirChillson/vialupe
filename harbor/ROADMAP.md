# Obol • Portus Debitum

[Play TEST](https://vialupe.com/test/) · [Technical guide](README.md) · [Session rule](AGENTS.md)

**Every game session ends with a roadmap review.** Check the actual build, update the review below and recommend one specific next step to the player. Revisit the priorities when playtesting gives us better evidence.

## What we are building

A browser RPG set around a working Mediterranean harbor. A fish seller should have a livelihood and an opinion. A god in the marketplace should turn heads. The wilds and islands give us more room for myth.

- Keep the first click obvious. Put alternate actions on right-click and long press. Keep dialogue in chat, shops focused on stock and selling in the bag. Show levels on the skill grid and details on demand. Leave combat shortcuts out.
- Use the same three character builds, expressive faces, grounded poses, warm faceted forms, painted item icons and readable silhouettes across the world. Check equipped, bag and dropped versions of new objects. Refer to the character sheet in the Obol handoff.
- Give quests a task, a complication and a consequence. Let the player solve something through action. Give quieter training and attentive play different benefits. A better method should give players something interesting to learn.
- Simulate actions on 600 ms ticks. Animate continuously. Keep rewards, rolls and item ownership out of rendering code. TEST is single-player with local saves. A future server will own authoritative state and check proximity and command validity.

## Progression and rewards

Level 10 should take about 1–2 hours of normal training and level 20 about 5–6 hours total per skill. A new player should find a useful upgrade well before 10. Calibrate around routes with appropriate tools, misses, burns, food and banking. Also test a fresh account earning its own supplies.

The shared curve reaches 14,386 XP at 10, 20 million at 92 and 40 million at 99. Keep regular unlocks through about 92. Reserve 93–99 for mastery, prestige and rare legendary exceptions. Avoid time gates. As a planning example, 60–80k XP/hour would put the last seven levels at roughly 250–333 hours. Those rates depend on future high-level content. Plan multiple competitive routes before releasing that content, including a high-attention option, a relaxed method and a useful production route. Compare XP, costs, profit and attention per hour.

| Level | Material | Level | Material |
| ---: | --- | ---: | --- |
| 0 | Wood | 36 | Pig Iron (pink) |
| 4 | Bone | 45 | Orichalcum |
| 8 | Copper | 55 | Cobalt |
| 12 | Iron | 62 | Pearlescent |
| 18 | Bronze | 76 | Obsidian |
| 25 | Steel | 88 | Crystal |
| 30 | Electrum | | |

Zero means unrestricted. Attack gates melee weapons and Defense gates armor. Use the relevant skill for profession tools, Ranged and Sorcery. Give new materials distinctive sources and useful families. Only create combinations that make sense for their construction or use. Give a weapon an identity through reach, cadence, hand use, damage type and a target that rewards using it.

Start with complete armor pieces. Explore modular linings later. Heavy kit can cost run energy and restrictive helms can affect accuracy. Preserve normal movement speed and 28 bag slots. No routine durability. A specific special item may earn an exception if its use creates an interesting choice.

## Skills and rollout

Plan for 24 skills with room for four more. Only show playable skills.

| Group | Skills |
| --- | --- |
| Combat and faith | Attack, Strength, Defense, Vitality, Ranged, Sorcery, Piety |
| Gathering and husbandry | Mining, Woodcutting, Fishing, Foraging, Farming, Husbandry |
| Production | Smithing, Carving, Cooking, Vintning, Weaving, Artisanship |
| Adventure | Athletics, Labors, Thieving, Navigation, Rhetoric |

1. **Foundation** — Shared progression, save migration, material rules, melee choices, equipment screen and a physical bank. Six skills playable.
2. **First equipment upgrades** — Make Wood through Bronze playable in small releases. Connect drops and merchants to distinct weapons, shields and armor. Check all three builds, icons, ground models, enemies and level gates together.
3. **Make the gear** — Mining and Smithing for metal, Woodcutting and Carving for timber and bone. Keep early drops and shops useful alongside crafted gear.
4. **A reason to use it** — Labors, a quest, the first dungeon and boss, and collection records. Reward learning the encounter and trying different equipment.
5. **Harbor economy** — Foraging, Farming, Husbandry, Weaving, expanded Cooking, Vintning and Artisanship. Link farms, kitchens and temples through food, cloth, oil and wine.
6. **Other combat paths** — Ranged, Sorcery and Piety. Explore meaningful conflicts between divine favors and wines. Give each path a source of supplies.
7. **Travel and specializations** — Athletics, Thieving, Rhetoric and Navigation. Add islands, then consider mounts as routes and utility tied to Husbandry. Protect the value of walking and exploration.

## Session review • Foundation

- In TEST, train with wooden weapons or fists. Switch among four styles. The weapon family remembers your selection. Balanced shares XP among Attack, Strength and Defense, with Vitality trained separately. The equipment panel has twelve positions and optional stats. Weapon and offhand have usable items. The other positions and materials above Wood await content.
- The teal and gold chest by the pier stores items between visits on this device. Open it directly or choose Harbor bank from Places. Click to transfer one, right-click or long press for quantities, tabs and placeholders. Search spans the bank. Bag and equipped gear can be stored separately.
- Existing profiles retain levels and proportional progress through the old curve, rounded down to whole XP and capped at 99. Keep the profile key stable. Before another curve revision, add a migration from version 1 and test repeated loads.
- All 134 Node tests and the site build passed. Browser checks covered the combat panel, gear and bank on desktop, the gear and bank on mobile layouts, the route to the chest and a legacy profile reload. Reproduce timing with `node harbor/balance.mjs`.

| Simulated route | Hours to 10 | Hours to 20 |
| --- | ---: | ---: |
| Fishing with supplied tackle | 1.46 | 5.36 |
| Cooking with supplied ingredients | 1.40 | 5.90 |
| Attack only, wood short sword, Strength 1 | 1.75 | 9.24 |
| Balanced, all three melee skills together | 3.78 | 16.15 |

These are cumulative seeded medians. Work samples use 30 runs, 22 cargo spaces and 30 seconds per trip. Combat samples use 10 runs, a shield, regular boars, four ticks between kills and a minute per 24 supplied chops. Balanced takes about 5.38 hours per skill to 20. Focused Attack slows down as damage stays flat. Test it again with upgrades. Supply acquisition and real player travel still need field testing.

## Session review • Equipment clarity

Equipment shows signed Attack, damage and defense bonuses from the worn gear. Keep raw combat rolls internal. A shield can be worn alone or with a one-handed weapon and stays equipped when the weapon is removed. Two-handed weapons still need both hands. Coverage includes save restoration, full bags, unarmed defense and forearm placement on all three builds. The combat formulas and progression targets are unchanged.

**Next priority — the first Bone upgrade.** Let a harbor carver shape a boar tusk into a Bone Pugio or a bone-bound Clava. Require Attack 4 to wield them. Pair the existing stab-friendly boar with a shoreline crab vulnerable to crush. Measure time to the first upgrade and whether swapping weapons changes the outcome enough to notice. Keep this playable before expanding the catalog.
