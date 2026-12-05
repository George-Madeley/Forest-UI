import { describe, expect, it } from "vitest";

import {
  countOfflineTiles,
  GeoMapBounds,
  GeoMapOfflineSource,
  latLngToTile,
  offlineTileRanges,
  rangeSize,
  span,
  splitBounds,
  tilesInBounds,
} from "./geoMapTiles";

/** Greater London. */
const london: GeoMapBounds = [
  [51.28, -0.51],
  [51.69, 0.33],
];

/**
 * Builds a tile URL.
 *
 * @param z - Zoom level.
 * @param x - Column.
 * @param y - Row.
 * @returns The URL.
 */
const getTileUrl = (z: number, x: number, y: number) => `/${z}/${x}/${y}.png`;

/**
 * Creates an offline source with 256-pixel tiles from zoom 0 to 18.
 *
 * @param overrides - Fields to replace.
 * @returns The source.
 */
const source = (
  overrides: Partial<GeoMapOfflineSource> = {}
): GeoMapOfflineSource => ({
  tileSize: 256,
  zoomOffset: 0,
  minZoom: 0,
  maxZoom: 18,
  getTileUrl,
  ...overrides,
});

describe("span", () => {
  it("returns the integers between both ends, inclusive", () => {
    expect(span(3, 6)).toEqual([3, 4, 5, 6]);
  });

  it("returns one integer when both ends are equal", () => {
    expect(span(2, 2)).toEqual([2]);
  });

  it("returns nothing when the range is reversed", () => {
    expect(span(6, 3)).toEqual([]);
  });
});

describe("latLngToTile", () => {
  it.each([
    ["London at zoom 10", [51.5, -0.12], 10, { x: 511, y: 340 }],
    ["Sydney at zoom 5", [-33.87, 151.21], 5, { x: 29, y: 19 }],
    ["the origin at zoom 1", [0, 0], 1, { x: 1, y: 1 }],
    ["anywhere at zoom 0", [51.5, -0.12], 0, { x: 0, y: 0 }],
  ] as const)("finds the tile for %s", (_name, position, z, tile) => {
    expect(latLngToTile([...position], z)).toEqual(tile);
  });

  it("halves the grid for 512-pixel tiles", () => {
    expect(latLngToTile([51.5, -0.12], 10, 512)).toEqual({ x: 255, y: 170 });
  });

  it("keeps one tile for tiles larger than the world at zoom 0", () => {
    expect(latLngToTile([-51.5, 100], 0, 512)).toEqual({ x: 0, y: 0 });
  });

  it.each([
    ["the north pole", [90, 0], { x: 2, y: 0 }],
    ["the south pole", [-90, 0], { x: 2, y: 3 }],
    ["longitude 180", [0, 180], { x: 3, y: 2 }],
    ["longitude -180", [0, -180], { x: 0, y: 2 }],
  ] as const)("keeps %s inside the grid", (_name, position, tile) => {
    expect(latLngToTile([...position], 2)).toEqual(tile);
  });
});

describe("tilesInBounds", () => {
  it("covers the bounds from the north-west to the south-east tile", () => {
    expect(tilesInBounds(london, 10)).toEqual({
      z: 10,
      minX: 510,
      maxX: 512,
      minY: 339,
      maxY: 341,
    });
  });

  it("uses the tile size", () => {
    expect(tilesInBounds(london, 10, 512)).toEqual({
      z: 10,
      minX: 255,
      maxX: 256,
      minY: 169,
      maxY: 170,
    });
  });
});

describe("splitBounds", () => {
  it("keeps bounds that don't cross the antimeridian", () => {
    expect(splitBounds(london)).toEqual([london]);
  });

  it("splits bounds whose west edge is east of their east edge", () => {
    expect(
      splitBounds([
        [0, 170],
        [10, -170],
      ])
    ).toEqual([
      [
        [0, 170],
        [10, 180],
      ],
      [
        [0, -180],
        [10, -170],
      ],
    ]);
  });

  it("wraps and splits longitudes beyond ±180", () => {
    /** The two halves of a view from 170 to 190. */
    const halves: GeoMapBounds[] = [
      [
        [0, 170],
        [10, 180],
      ],
      [
        [0, -180],
        [10, -170],
      ],
    ];
    expect(
      splitBounds([
        [0, 170],
        [10, 190],
      ])
    ).toEqual(halves);
    expect(
      splitBounds([
        [0, -190],
        [10, -170],
      ])
    ).toEqual(halves);
    expect(
      splitBounds([
        [0, 190],
        [10, 210],
      ])
    ).toEqual([
      [
        [0, -170],
        [10, -150],
      ],
    ]);
  });

  it("covers the whole world for bounds 360° or wider", () => {
    expect(
      splitBounds([
        [0, -200],
        [10, 200],
      ])
    ).toEqual([
      [
        [0, -180],
        [10, 180],
      ],
    ]);
  });
});

describe("rangeSize", () => {
  it("counts an inverted range as empty", () => {
    expect(rangeSize({ z: 4, minX: 15, maxX: 0, minY: 7, maxY: 8 })).toBe(0);
  });

  it("counts every tile in the range", () => {
    expect(
      rangeSize({ z: 10, minX: 510, maxX: 512, minY: 339, maxY: 341 })
    ).toBe(9);
  });

  it("counts a single tile", () => {
    expect(rangeSize({ z: 0, minX: 0, maxX: 0, minY: 0, maxY: 0 })).toBe(1);
  });
});

describe("offlineTileRanges", () => {
  it("returns one range per map zoom level, in order", () => {
    expect(offlineTileRanges(source(), london, 2, 4)).toEqual([
      { z: 2, minX: 1, maxX: 2, minY: 1, maxY: 1 },
      { z: 3, minX: 3, maxX: 4, minY: 2, maxY: 2 },
      { z: 4, minX: 7, maxX: 8, minY: 5, maxY: 5 },
    ]);
  });

  it("clamps to the source's zoom levels, without repeating one", () => {
    /** The ranges for map zooms 0 to 6 of a source with tiles at 2 to 4. */
    const ranges = offlineTileRanges(
      source({ minZoom: 2, maxZoom: 4 }),
      london,
      0,
      6
    );

    expect(ranges.map(({ z }) => z)).toEqual([2, 3, 4]);
  });

  it("applies the zoom offset and the source's tile size", () => {
    expect(
      offlineTileRanges(
        source({ tileSize: 512, zoomOffset: -1, maxZoom: 14 }),
        london,
        0,
        3
      )
    ).toEqual([
      { z: 0, minX: 0, maxX: 0, minY: 0, maxY: 0 },
      { z: 1, minX: 0, maxX: 0, minY: 0, maxY: 0 },
      { z: 2, minX: 0, maxX: 1, minY: 0, maxY: 0 },
    ]);
  });

  it("covers fractional map zooms with whole tile zooms", () => {
    expect(
      offlineTileRanges(source(), london, 2.5, 3.5).map(({ z }) => z)
    ).toEqual([2, 3, 4]);
    expect(
      offlineTileRanges(source(), london, 4.5, 6).every(({ z }) =>
        Number.isInteger(z)
      )
    ).toBe(true);
  });

  it("returns nothing when the zoom range is reversed", () => {
    expect(offlineTileRanges(source(), london, 5, 3)).toEqual([]);
  });
});

describe("countOfflineTiles", () => {
  it("counts the tiles on both sides of the antimeridian", () => {
    /** Tiles from 170 to 180 plus tiles from -180 to -170. */
    const expected =
      countOfflineTiles(
        source(),
        [
          [0, 170],
          [10, 180],
        ],
        3,
        5
      ) +
      countOfflineTiles(
        source(),
        [
          [0, -180],
          [10, -170],
        ],
        3,
        5
      );

    expect(expected).toBeGreaterThan(0);
    expect(
      countOfflineTiles(
        source(),
        [
          [0, 170],
          [10, -170],
        ],
        3,
        5
      )
    ).toBe(expected);
    expect(
      countOfflineTiles(
        source(),
        [
          [0, 170],
          [10, 190],
        ],
        3,
        5
      )
    ).toBe(expected);
  });

  it("adds up the tiles of every zoom level", () => {
    expect(countOfflineTiles(source(), london, 2, 4)).toBe(2 + 2 + 2);
    expect(countOfflineTiles(source(), london, 10, 10)).toBe(9);
  });

  it("counts nothing for a reversed zoom range", () => {
    expect(countOfflineTiles(source(), london, 5, 3)).toBe(0);
  });
});
