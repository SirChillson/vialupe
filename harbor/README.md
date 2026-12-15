# Obol harbor study

Visit `/test/` with WebGL 2 enabled. Run `npm ci`, then `npm start` for the Eleventy development server. Use `npm test` for the Node checks and `npm run build` to refresh the tracked site, including both separate bundles.

This is an independent visual playground. It shares the self-hosted fonts and Three.js dependency with Obol. It has no access to gameplay state, accounts, or inventory. Appearance indices are stored in local storage under `obol.port.look.v1`. Append to the lists or migrate the key to preserve saved selections.

- `main.mjs` handles camera, interactions, wardrobe preview, path following and transitions between shore and boat.
- `port.mjs` places scenery, local residents and obstacles. Coordinates are metres on the XZ plane with Y up. A three-element obstacle describes a circle and a four-element obstacle describes a rectangle with half-extents. Include clearance in both.
- `citizen.mjs` builds each avatar from the same joint hierarchy. The animation takes elapsed seconds and distance traveled per rendered frame. To integrate with a tick simulation, pass the distance along the interpolated route for that frame. Keep authoritative movement decisions in the simulation.
- `shapes.mjs` builds and batches vertex-colored geometry. Batch the static parts of each joint before attaching articulated children.
- `tide.mjs` owns the water surface, reflections, boats and wake. Keep the JS wave coefficients in sync with the shader. Boat motion samples the heights at the bow, stern and sides. Sailing is limited to the demonstration bay.
- `src/test/` contains the page and responsive controls. Edit source files and rebuild instead of hand-editing `_site/test`.

For a visual check, rotate each frame and build during idle, walking and running. Save and reload, try a different appearance and cancel. Walk around the fountain, talk to the fish seller, board the skiff, sail into the bay and return. Check portrait and landscape framing as well as the desktop view.

## Reusing a character

The editor, world player and residents all call the same factory. In a placement script, a new character needs only a parent and the selections that differ from the defaults.

```js
const baker = citizen(scene, { build: 2, face: 1, style: 2, outfit: 3, shoes: 2 })
baker.root.position.set(x, 0, z)
baker.sockets.rightHand.add(bread)
baker.animate(timeSeconds, deltaSeconds, distanceMetres, running, waving)
```

- Add proportions, head parameters, outfit combinations and footwear to `characters/catalog.mjs`. An outfit combines an existing top, neck piece and bag. Residents can use the new combination immediately.
- `portrait.mjs` and `hair.mjs` use head-local millimetres around a shared eye line. `limbs.mjs` defines joint lengths and limb meshes in metres. `clothes.mjs` fits clothing to each body, including a border that moves with the pleated hem.
- `sculpt.mjs` builds arbitrary cross sections, ribbons and tapered paths with local vertex shading. These helpers are independent of character anatomy and can also form scenery pieces.
- `motion.mjs` solves the stride once per frame. A separate mutable motion state belongs to each actor. Pass it as `{motion}` in the factory's third argument to preserve stride while replacing an appearance.
- `studio.mjs` lights the same avatar against a neutral background. The game camera continues to use the harbor lighting.

Run `node --test harbor/characters.test.mjs` for the part catalog, attachment points, foot contact, joint solver and frame-rate checks.
