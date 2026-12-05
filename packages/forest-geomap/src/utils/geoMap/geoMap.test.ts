import { describe, expect, it } from "vitest";

import {
  definedOptions,
  fromGeoJSON,
  GeoMapPosition,
  GeoMapShape,
  toGeoJSON,
} from "./geoMap";

describe("definedOptions", () => {
  it("drops undefined properties and keeps every other value", () => {
    expect(
      definedOptions({
        tileSize: undefined,
        opacity: 0,
        attribution: "",
        bounds: null,
        noWrap: false,
      })
    ).toEqual({ opacity: 0, attribution: "", bounds: null, noWrap: false });
  });

  it("returns a copy", () => {
    /** The options to clean. */
    const options = { opacity: 1 };

    expect(definedOptions(options)).not.toBe(options);
  });
});

describe("toGeoJSON", () => {
  it("writes a circle as a point with its radius", () => {
    expect(
      toGeoJSON({ type: "circle", center: [51.5, -0.12], radius: 250 })
    ).toEqual({
      type: "Feature",
      properties: { shape: "circle", radius: 250 },
      geometry: { type: "Point", coordinates: [-0.12, 51.5] },
    });
  });

  it("closes a polygon's ring in longitude, latitude order", () => {
    expect(
      toGeoJSON({
        type: "polygon",
        positions: [
          [0, 0],
          [0, 1],
          [1, 1],
        ],
      })
    ).toEqual({
      type: "Feature",
      properties: { shape: "polygon" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 0],
          ],
        ],
      },
    });
  });

  it("does not close a polygon's ring twice", () => {
    /** The feature for an already closed ring. */
    const feature = toGeoJSON({
      type: "polygon",
      positions: [
        [0, 0],
        [0, 1],
        [1, 1],
        [0, 0],
      ],
    });

    expect(feature.geometry).toEqual({
      type: "Polygon",
      coordinates: [
        [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 0],
        ],
      ],
    });
  });

  it("writes an empty polygon with no rings", () => {
    expect(toGeoJSON({ type: "polygon", positions: [] }).geometry).toEqual({
      type: "Polygon",
      coordinates: [],
    });
  });

  it.each<GeoMapPosition[]>([
    [[0, 0]],
    [
      [0, 0],
      [1, 1],
    ],
    [
      [0, 0],
      [1, 1],
      [0, 0],
    ],
  ])(
    "writes a polygon with fewer than three vertices with no rings",
    (...positions) => {
      expect(toGeoJSON({ type: "polygon", positions }).geometry).toEqual({
        type: "Polygon",
        coordinates: [],
      });
    }
  );

  it("writes a polyline as an open line string", () => {
    expect(
      toGeoJSON({
        type: "polyline",
        positions: [
          [10, 20],
          [11, 21],
        ],
      })
    ).toEqual({
      type: "Feature",
      properties: { shape: "polyline" },
      geometry: {
        type: "LineString",
        coordinates: [
          [20, 10],
          [21, 11],
        ],
      },
    });
  });

  it("writes a rectangle as a closed polygon of its corners", () => {
    expect(
      toGeoJSON({
        type: "rectangle",
        bounds: [
          [50, -1],
          [52, 1],
        ],
      })
    ).toEqual({
      type: "Feature",
      properties: { shape: "rectangle" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-1, 50],
            [1, 50],
            [1, 52],
            [-1, 52],
            [-1, 50],
          ],
        ],
      },
    });
  });

  it("keeps longitudes outside -180 to 180", () => {
    /** The feature for a line across the antimeridian. */
    const feature = toGeoJSON({
      type: "polyline",
      positions: [
        [0, 179],
        [0, 181],
      ],
    });

    expect(feature.geometry).toEqual({
      type: "LineString",
      coordinates: [
        [179, 0],
        [181, 0],
      ],
    });
  });
});

describe("fromGeoJSON", () => {
  it.each<[string, GeoMapShape]>([
    ["circle", { type: "circle", center: [51.5, -0.12], radius: 250 }],
    [
      "polygon",
      {
        type: "polygon",
        positions: [
          [0, 0],
          [0, 1],
          [1, 1],
        ],
      },
    ],
    [
      "polyline",
      {
        type: "polyline",
        positions: [
          [10, 20],
          [11, 21],
        ],
      },
    ],
    [
      "rectangle",
      {
        type: "rectangle",
        bounds: [
          [50, -1],
          [52, 1],
        ],
      },
    ],
  ])("reads back a %s written by toGeoJSON", (_type, shape) => {
    expect(fromGeoJSON(toGeoJSON(shape))).toEqual(shape);
  });

  it("returns null for a point without a radius", () => {
    expect(
      fromGeoJSON({
        type: "Feature",
        properties: null,
        geometry: { type: "Point", coordinates: [1, 2] },
      })
    ).toBeNull();
  });

  it.each([null, "", true, -5, "abc"])(
    "returns null for a point with a radius of %j",
    (radius) => {
      expect(
        fromGeoJSON({
          type: "Feature",
          properties: { radius },
          geometry: { type: "Point", coordinates: [1, 2] },
        })
      ).toBeNull();
    }
  );

  it.each([
    [0, 0],
    [25, 25],
    ["25", 25],
  ])("reads a point with a radius of %j as a circle", (radius, expected) => {
    expect(
      fromGeoJSON({
        type: "Feature",
        properties: { radius },
        geometry: { type: "Point", coordinates: [1, 2] },
      })
    ).toEqual({ type: "circle", center: [2, 1], radius: expected });
  });

  it("keeps only the outer ring of a polygon with holes", () => {
    expect(
      fromGeoJSON({
        type: "Feature",
        properties: null,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [0, 0],
              [10, 0],
              [10, 10],
              [0, 0],
            ],
            [
              [2, 2],
              [4, 2],
              [4, 4],
              [2, 2],
            ],
          ],
        },
      })
    ).toEqual({
      type: "polygon",
      positions: [
        [0, 0],
        [0, 10],
        [10, 10],
      ],
    });
  });

  it("reads a polygon from elsewhere, with or without a closing position", () => {
    /** The expected shape. */
    const shape = {
      type: "polygon",
      positions: [
        [0, 0],
        [0, 1],
        [1, 1],
      ],
    };

    expect(
      fromGeoJSON({
        type: "Feature",
        properties: {},
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [0, 0],
              [1, 0],
              [1, 1],
              [0, 0],
            ],
          ],
        },
      })
    ).toEqual(shape);
    expect(
      fromGeoJSON({
        type: "Feature",
        properties: {},
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [0, 0],
              [1, 0],
              [1, 1],
            ],
          ],
        },
      })
    ).toEqual(shape);
  });

  it("reads a four-cornered polygon as a polygon unless marked a rectangle", () => {
    /** A square ring. */
    const coordinates = [
      [
        [-1, 50],
        [1, 50],
        [1, 52],
        [-1, 52],
        [-1, 50],
      ],
    ];

    expect(
      fromGeoJSON({
        type: "Feature",
        properties: {},
        geometry: { type: "Polygon", coordinates },
      })?.type
    ).toBe("polygon");
  });

  it("reads a rectangle's corners in any order", () => {
    expect(
      fromGeoJSON({
        type: "Feature",
        properties: { shape: "rectangle" },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [1, 52],
              [-1, 52],
              [-1, 50],
              [1, 50],
              [1, 52],
            ],
          ],
        },
      })
    ).toEqual({
      type: "rectangle",
      bounds: [
        [50, -1],
        [52, 1],
      ],
    });
  });

  it("reads an empty polygon as one with no positions", () => {
    expect(
      fromGeoJSON({
        type: "Feature",
        properties: {},
        geometry: { type: "Polygon", coordinates: [] },
      })
    ).toEqual({ type: "polygon", positions: [] });
  });

  it.each<[string, GeoJSON.Geometry]>([
    ["a multi-point", { type: "MultiPoint", coordinates: [[0, 0]] }],
    [
      "a multi-polygon",
      {
        type: "MultiPolygon",
        coordinates: [
          [
            [
              [0, 0],
              [1, 0],
              [1, 1],
              [0, 0],
            ],
          ],
        ],
      },
    ],
  ])("returns null for %s", (_name, geometry) => {
    expect(fromGeoJSON({ type: "Feature", properties: {}, geometry })).toBe(
      null
    );
  });
});
