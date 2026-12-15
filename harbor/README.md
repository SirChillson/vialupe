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
