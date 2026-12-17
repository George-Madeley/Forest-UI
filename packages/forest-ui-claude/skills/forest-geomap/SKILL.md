---
name: forest-geomap
description: How to use Forest GeoMap (@forest/geomap), a Leaflet map library built on @forest/ui. Use for any map work in a project that depends on @forest/geomap, even in files that don't import it yet; when writing, reviewing or debugging code that imports @forest/geomap; or when the user wants a map, layers, shapes, devices, map controls or offline tiles.
---

# Forest GeoMap (`@forest/geomap`)

Leaflet maps for React, built on @forest/ui. It comes the same way as @forest/ui: from the same forest-ui submodule, through
the `@forest/geomap` alias, or as the `@forest/geomap` npm package. Everything in the forest-ui skill applies here too.

## Reference

Look up @forest/geomap before writing code with it, rather than guessing its API from MUI:

- [references/index.md](references/index.md) names every guide and module by category. Each category links to its
  own index (`references/index/guides/<category>.md` or `references/index/api/<category>.md`) with a one-line
  summary of each, and each module's exports. Read only the categories the task needs.
- `references/api/<category>/<module>.md` (e.g. `api/components/GeoMap.md`) has each export's import
  line, description, props or members, signatures and CSS classes.

In a submodule the reference is generated, not committed. If `references/index.md` doesn't exist, tell the user to
run `/forest-ui:init`, and until then read the TSDoc in the submodule's source instead. The npm package ships it.

## Rules

- Never edit the forest-ui submodule or the installed `@forest` packages. Changes belong upstream in the forest-ui repo.
- Peers: `leaflet`, `react-leaflet` (and `@types/leaflet` as a dev dependency). Vector layers also need
  `protomaps-leaflet`; skip it for raster, WMS and WMTS layers only.
- Import Leaflet's stylesheet once, in the root layout or entry file: `import "@forest/geomap/styles/leaflet";`.
- Leaflet reads `window` as soon as it is imported, so maps render in the browser only. Single-page apps need
  nothing extra. With Next.js, or React Router with server rendering, load the component that contains the map
  on the client only, with `createClientGeoMap` (any framework; renders `fallback` until the map loads):

  ```tsx
  "use client";
  import createClientGeoMap from "@forest/geomap/utils/createClientGeoMap";
  import Skeleton from "@mui/material/Skeleton";
  const DeviceMap = createClientGeoMap(() => import("./DeviceMap"), {
    fallback: <Skeleton height={400} />,
  });
  ```

- These modules don't import Leaflet and are safe on the server (e.g. in a route handler). Import them by their
  own path, never from `@forest/geomap` or `@forest/geomap/utils`, which pull in Leaflet:
  `@forest/geomap/utils/createClientGeoMap`, `@forest/geomap/utils/geoMap` (`fromGeoJSON`, `toGeoJSON`), `@forest/geomap/utils/geoMapTiles`
  (`countOfflineTiles`, `latLngToTile`) and `@forest/geomap/utils/geoMapTileStore` (`tileKey`). The tile store's
  functions use IndexedDB, so call them in the browser.
- Every map element (layers, shapes, devices, controls) renders inside a `GeoMap`. Read or drive the map state
  with `useGeoMap` (`@forest/geomap/hooks/useGeoMap`).
- `@forest/geomap` has no side effects apart from `@forest/geomap/styles/leaflet`, so importing from the package root is
  tree-shaken, but folder paths such as
  `@forest/geomap/hooks/useGeoMap` are still preferred.

## Theme

Type GeoMap's theme entries with `import type {} from "@forest/geomap/themeCssVarsAugmentation";` in the file that
creates the theme, or one component at a time, e.g.
`import type {} from "@forest/geomap/components/GeoMap/geoMapOverrides";`.
