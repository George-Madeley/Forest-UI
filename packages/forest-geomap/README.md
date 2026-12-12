# @forest/geomap

Forest GeoMap: a modular [Leaflet](https://leafletjs.com/) map for React, themed with MUI and built on `@forest/ui`.
Layers, devices, shapes, drawing, controls and offline maps.

**Documentation:** <https://github.com/George-Madeley/Forest-UI>

## Install

Set up `@forest/ui` first ([Installation](https://github.com/George-Madeley/Forest-UI)); GeoMap is
published to the same registry. Then install it with Leaflet:

```bash
yarn add @forest/geomap leaflet react-leaflet
yarn add -D @types/leaflet
```

Vector layers also need `protomaps-leaflet`.

## Use

Load Leaflet's stylesheet once, at your app's entry:

```tsx
import "@forest/geomap/styles/leaflet";
```

Leaflet reads `window` when it is imported, so apps that render on the server must load their maps in the browser,
with `createClientGeoMap` from `@forest/geomap/utils/createClientGeoMap`. See
[Installation](https://github.com/George-Madeley/Forest-UI).

## Links

- [Changelog](https://github.com/George-Madeley/Forest-UI/blob/release/CHANGELOG.md)
- [Issues](https://github.com/George-Madeley/Forest-UI/issues)
