import { Layer, Map as LeafletMap, Marker } from "leaflet";

import { GeoMapPosition } from "../../src/utils/geoMap";

/**
 * Returns the map's layers of one type.
 *
 * @param map - The map.
 * @param type - The layer class, e.g. `Circle`.
 * @returns The layers, in the order the map holds them.
 */
export function layersOf<T extends Layer>(
  map: LeafletMap,
  type: abstract new (...args: never[]) => T
): T[] {
  /** The matching layers. */
  const found: T[] = [];
  map.eachLayer((layer) => {
    if (layer instanceof type) found.push(layer);
  });
  return found;
}

/**
 * Finds a marker by its title, as `GeoMapHandle` sets it.
 *
 * @param map - The map.
 * @param title - The marker's title.
 * @returns The marker.
 */
export function markerTitled(map: LeafletMap, title: string): Marker {
  /** The marker. */
  const marker = layersOf(map, Marker).find(
    (layer) => layer.options.title === title
  );
  if (!marker) throw new Error(`No marker titled "${title}"`);
  return marker;
}

/**
 * Drags a marker to a position, as Leaflet reports a mouse drag.
 *
 * @param marker - The marker.
 * @param position - Where it is dragged to.
 * @param drop - Whether to drop it there, firing `dragend`.
 */
export function dragMarker(
  marker: Marker,
  position: GeoMapPosition,
  drop = true
) {
  marker.fire("dragstart");
  marker.setLatLng(position);
  marker.fire("drag");
  if (drop) marker.fire("dragend");
}
