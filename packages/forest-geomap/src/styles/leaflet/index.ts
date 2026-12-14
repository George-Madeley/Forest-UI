/**
 * Loads Leaflet's stylesheet, which every map needs. Import it once, for its
 * side effect, at the app's entry: `import "@forest/geomap/styles/leaflet";`.
 * The same as importing `leaflet/dist/leaflet.css` yourself. It imports CSS,
 * so it needs a bundler that handles CSS imports.
 *
 * @packageDocumentation
 */
import "leaflet/dist/leaflet.css";

export {};
