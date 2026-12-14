# ECOLOOP NEXUS v1.2 — Cairo 3D Digital Twin

## Added
- Live CesiumJS 3D viewer backed by Google Maps Platform Photorealistic 3D Tiles.
- Night-grade presentation with a restrained dark tint, cyan/green industrial markers and a cinematic vignette.
- Compact guest-accessible API projection for all 3,450 synthetic industrial entities.
- Interactive category markers for factories, laboratories, logistics providers, processors, recyclers, warehouses and other support entities.
- Entity selection from the 3D map opens the complete synthetic entity profile.
- After a matching run, the selected multi-party transaction is drawn as a glowing route where participant coordinates are available.
- Runtime-only Google API key entry. The key is kept in the current browser tab's sessionStorage and is not bundled or sent to the ECOLOOP backend.
- Arabic setup guide for Google Cloud, key restrictions, billing, attribution, data boundaries and troubleshooting.

## Unchanged
- AI Architecture remains read-only exploration.
- Model Registry remains under construction.
- The 3,450-entity deterministic synthetic Cairo population and all entity profile fields are unchanged.
- Existing X1/H02 matching operation, OR solver, lifecycle and eight evidence dimensions are unchanged.
- Guest-only demo access and no-registration boundary are unchanged.

## Important boundaries
- Google 3D Tiles are streamed for visualization; the application does not download or store Google map tiles offline.
- The night appearance is a rendering grade over Google's photorealistic imagery, not native night photography.
- Industrial entity coordinates remain synthetic offsets around industrial-zone centroids, not verified premises or navigation-grade coordinates.
- Live Google 3D rendering requires the user to provide a restricted Google Maps Platform API key, enable Map Tiles API and billing, and have coverage available for the selected viewport.
