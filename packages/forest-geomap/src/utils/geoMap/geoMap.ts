/**
 * Removes `undefined` properties from Leaflet options. Leaflet's `setOptions`
 * copies every key, so an `undefined` value would replace the default (e.g. a
 * `tileSize` of `undefined` breaks tile loading).
 * @param options - The options to clean.
 * @returns A copy of `options` without `undefined` properties.
 */
export function definedOptions<T extends object>(options: T): T {
  return Object.fromEntries(
    Object.entries(options).filter(([, value]) => value !== undefined)
  ) as T;
}

/**
 * A position as `[latitude, longitude]` in decimal degrees.
 */
export type GeoMapPosition = [lat: number, lng: number];

/**
 * A circle with its radius in metres.
 */
export interface GeoMapCircleShape {
  /** Shape type. */
  type: "circle";
  /** Centre of the circle. */
  center: GeoMapPosition;
  /** Radius in metres. */
  radius: number;
}

/**
 * A closed polygon. The first vertex is not repeated at the end.
 */
export interface GeoMapPolygonShape {
  /** Shape type. */
  type: "polygon";
  /** Vertices in order. */
  positions: GeoMapPosition[];
}

/**
 * An open line through a series of positions.
 */
export interface GeoMapPolylineShape {
  /** Shape type. */
  type: "polyline";
  /** Points in order. */
  positions: GeoMapPosition[];
}

/**
 * A rectangle aligned to lines of latitude and longitude.
 */
export interface GeoMapRectangleShape {
  /** Shape type. */
  type: "rectangle";
  /** South-west and north-east corners. */
  bounds: [southWest: GeoMapPosition, northEast: GeoMapPosition];
}

/**
 * Any shape that GeoMap can draw and edit.
 */
export type GeoMapShape =
  | GeoMapCircleShape
  | GeoMapPolygonShape
  | GeoMapPolylineShape
  | GeoMapRectangleShape;

/**
 * Whether two positions are the same point.
 * @param a - First position.
 * @param b - Second position.
 * @returns `true` if both coordinates are equal.
 */
function samePosition(a: ArrayLike<number>, b: ArrayLike<number>) {
  return a[0] === b[0] && a[1] === b[1];
}

/**
 * Converts a shape to a GeoJSON feature. GeoJSON has no circle, so a circle
 * becomes a `Point` with a `radius` property in metres. Positions are written
 * as they are: shapes that cross the antimeridian are not split, so their
 * longitudes may fall outside -180 to 180, unlike RFC 7946 recommends. A
 * polygon with fewer than three vertices can't form a valid ring, so it is
 * written with no rings, like an empty polygon.
 * @param shape - The shape to convert.
 * @returns The GeoJSON feature, with `properties.shape` set to the shape type.
 */
export function toGeoJSON(shape: GeoMapShape): GeoJSON.Feature {
  /**
   * Swaps a position to GeoJSON's `[longitude, latitude]` order.
   * @param position - The position to swap.
   * @returns The GeoJSON position.
   */
  const lngLat = (position: GeoMapPosition) => [position[1], position[0]];
  switch (shape.type) {
    case "circle":
      return {
        type: "Feature",
        properties: { shape: "circle", radius: shape.radius },
        geometry: { type: "Point", coordinates: lngLat(shape.center) },
      };
    case "polygon": {
      /** The vertices. */
      const positions = shape.positions;
      /** Whether the ring already ends where it starts. */
      const closed =
        positions.length > 1 &&
        samePosition(positions[0], positions[positions.length - 1]);
      return {
        type: "Feature",
        properties: { shape: "polygon" },
        geometry: {
          type: "Polygon",
          // A GeoJSON ring needs at least three distinct vertices.
          coordinates:
            positions.length - (closed ? 1 : 0) >= 3
              ? [
                  (closed ? positions : [...positions, positions[0]]).map(
                    lngLat
                  ),
                ]
              : [],
        },
      };
    }
    case "polyline":
      return {
        type: "Feature",
        properties: { shape: "polyline" },
        geometry: {
          type: "LineString",
          coordinates: shape.positions.map(lngLat),
        },
      };
    case "rectangle": {
      /** Edges of the rectangle. */
      const [[south, west], [north, east]] = shape.bounds;
      return {
        type: "Feature",
        properties: { shape: "rectangle" },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [west, south],
              [east, south],
              [east, north],
              [west, north],
              [west, south],
            ],
          ],
        },
      };
    }
  }
}

/**
 * Converts a GeoJSON feature made by {@link toGeoJSON} back to a shape. Other
 * `Polygon`, `LineString`, and `Point` features are also accepted; a `Point`
 * needs a `radius` property that is a number, or numeric text, of 0 or more.
 * Shapes have no holes, so only a `Polygon`'s outer ring is kept; its holes
 * are dropped.
 * @param feature - The GeoJSON feature.
 * @returns The shape, or `null` if the feature can't be represented.
 */
export function fromGeoJSON(feature: GeoJSON.Feature): GeoMapShape | null {
  /**
   * Swaps a GeoJSON position to `[latitude, longitude]` order.
   * @param position - The GeoJSON position.
   * @returns The position.
   */
  const latLng = (position: GeoJSON.Position): GeoMapPosition => [
    position[1],
    position[0],
  ];
  /** The feature's geometry. */
  const geometry = feature.geometry;
  switch (geometry?.type) {
    case "Point": {
      /** Radius as written in the feature's properties. */
      const raw: unknown = feature.properties?.radius;
      /** The radius as a number; `NaN` unless it is a number or numeric text. */
      const radius =
        typeof raw === "number"
          ? raw
          : typeof raw === "string" && raw.trim() !== ""
            ? Number(raw)
            : NaN;
      return Number.isFinite(radius) && radius >= 0
        ? { type: "circle", center: latLng(geometry.coordinates), radius }
        : null;
    }
    case "LineString":
      return {
        type: "polyline",
        positions: geometry.coordinates.map(latLng),
      };
    case "Polygon": {
      /** Outer ring. */
      const outer = geometry.coordinates[0] ?? [];
      /** Outer ring without its closing position, if it has one. */
      const ring = (
        outer.length > 1 && samePosition(outer[0], outer[outer.length - 1])
          ? outer.slice(0, -1)
          : outer
      ).map(latLng);
      if (feature.properties?.shape === "rectangle" && ring.length === 4) {
        /** Latitudes of the corners. */
        const lats = ring.map((p) => p[0]);
        /** Longitudes of the corners. */
        const lngs = ring.map((p) => p[1]);
        return {
          type: "rectangle",
          bounds: [
            [Math.min(...lats), Math.min(...lngs)],
            [Math.max(...lats), Math.max(...lngs)],
          ],
        };
      }
      return { type: "polygon", positions: ring };
    }
    default:
      return null;
  }
}
