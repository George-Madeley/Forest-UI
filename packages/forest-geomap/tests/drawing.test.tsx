import {
  latLng,
  LatLngBounds,
  Map as LeafletMap,
  Marker,
  Polygon,
} from "leaflet";
import { useEffect, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import GeoMap from "../src/components/GeoMap";
import GeoMapCircle from "../src/components/GeoMapCircle";
import GeoMapDraw from "../src/components/GeoMapDraw";
import GeoMapDrawControl from "../src/components/GeoMapDrawControl";
import GeoMapFitBoundsControl from "../src/components/GeoMapFitBoundsControl";
import GeoMapPolygon from "../src/components/GeoMapPolygon";
import GeoMapRectangle from "../src/components/GeoMapRectangle";
import useGeoMap from "../src/hooks/useGeoMap";
import {
  fromGeoJSON,
  GeoMapPosition,
  GeoMapShape,
  toGeoJSON,
} from "../src/utils/geoMap";
import { dragMarker, layersOf } from "./utils/leaflet";
import {
  act,
  fireEvent,
  renderWithProviders,
  screen,
  waitFor,
} from "./utils/render";

/**
 * Reports the map once it exists.
 *
 * @param props - The callback.
 * @param props.onMap - Receives the map.
 * @returns Nothing.
 */
function MapCapture(props: { onMap: (map: LeafletMap) => void }) {
  /** The map. */
  const { map } = useGeoMap();
  /** The callback. */
  const { onMap } = props;
  useEffect(() => {
    if (map) onMap(map);
  }, [map, onMap]);
  return null;
}

/**
 * An app that lets the user draw zones, edit them, and saves them as GeoJSON.
 *
 * @param props - The test's callbacks and starting zones.
 * @param props.onMap - Receives the map.
 * @param props.onSave - Receives the zones as GeoJSON after every change.
 * @param props.initial - Zones loaded from GeoJSON.
 * @returns The app.
 */
function DrawingApp(props: {
  onMap: (map: LeafletMap) => void;
  onSave: (features: GeoJSON.Feature[]) => void;
  initial?: GeoJSON.Feature[];
}) {
  /** The zones. */
  const [shapes, setShapes] = useState<GeoMapShape[]>(() =>
    (props.initial ?? []).flatMap((feature) => fromGeoJSON(feature) ?? [])
  );
  /** Saves the zones. */
  const { onSave } = props;
  useEffect(() => onSave(shapes.map(toGeoJSON)), [shapes, onSave]);

  /**
   * Replaces one zone.
   *
   * @param index - The zone's index.
   * @returns Stores the edited zone.
   */
  const replace = (index: number) => (shape: GeoMapShape) =>
    setShapes((prev) => prev.map((s, i) => (i === index ? shape : s)));

  return (
    <GeoMap center={[51.5, -0.12]} zoom={10}>
      <GeoMapDrawControl
        modes={["polygon", "circle", "rectangle"]}
        onClear={() => setShapes([])}
      />
      <GeoMapFitBoundsControl />
      <GeoMapDraw onCreate={(shape) => setShapes((prev) => [...prev, shape])} />
      {shapes.map((shape, index) =>
        shape.type === "polygon" ? (
          <GeoMapPolygon
            editable
            id={`zone-${index}`}
            key={index}
            onChange={replace(index)}
            positions={shape.positions}
          />
        ) : shape.type === "circle" ? (
          <GeoMapCircle
            center={shape.center}
            editable
            key={index}
            onChange={replace(index)}
            radius={shape.radius}
          />
        ) : shape.type === "rectangle" ? (
          <GeoMapRectangle
            bounds={shape.bounds}
            editable
            key={index}
            onChange={replace(index)}
          />
        ) : null
      )}
      <MapCapture onMap={props.onMap} />
    </GeoMap>
  );
}

/**
 * Renders the app and waits for its map.
 *
 * @param initial - Zones loaded from GeoJSON.
 * @returns The map, the save callback and helpers to draw.
 */
async function renderApp(initial?: GeoJSON.Feature[]) {
  /** Receives the map. */
  const onMap = vi.fn<(map: LeafletMap) => void>();
  /** Receives the zones as GeoJSON. */
  const onSave = vi.fn<(features: GeoJSON.Feature[]) => void>();
  renderWithProviders(
    <DrawingApp initial={initial} onMap={onMap} onSave={onSave} />
  );
  /** The map. */
  const map = await waitFor(() => {
    /** The reported map. */
    const reported = onMap.mock.lastCall?.[0];
    if (!reported) throw new Error("No map");
    return reported;
  });

  /**
   * Clicks the map.
   *
   * @param position - Where.
   */
  const clickMap = (position: GeoMapPosition) =>
    act(() => {
      map.fire("click", { latlng: latLng(position) });
    });

  /**
   * Clicks a control button. user-event clicks lack a pointerType, so Leaflet
   * takes two in a row for a touch double-tap and zooms the map itself.
   *
   * @param name - The button's label.
   */
  const clickButton = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }));

  /**
   * Returns the latest saved zones.
   *
   * @returns The zones as shapes.
   */
  const saved = () =>
    (onSave.mock.lastCall?.[0] ?? []).map((feature) => fromGeoJSON(feature));

  /**
   * Finds a handle at a position.
   *
   * @param position - The handle's position.
   * @returns The handle.
   */
  const handleAt = (position: GeoMapPosition) => {
    /** The handle. */
    const marker = layersOf(map, Marker).find((layer) =>
      layer.getLatLng().equals(position)
    );
    if (!marker) throw new Error(`No handle at ${position.join(", ")}`);
    return marker;
  };

  return { map, onSave, clickMap, clickButton, saved, handleAt };
}

/** A square zone's corners, about 7 km apart. */
const square: GeoMapPosition[] = [
  [51.45, -0.2],
  [51.55, -0.2],
  [51.55, -0.05],
  [51.45, -0.05],
];

describe("drawing and editing zones", () => {
  it("draws a polygon, edits and trims it, adds a circle, fits them and clears them", async () => {
    /** The app. */
    const { map, clickMap, clickButton, saved, handleAt } = await renderApp();

    // Draw a square with the polygon tool, closing it on the first corner.
    clickButton("Draw polygon");
    for (const corner of square) clickMap(corner);
    clickMap(square[0]);

    await waitFor(() =>
      expect(saved()).toEqual([{ type: "polygon", positions: square }])
    );
    expect(
      screen.getByRole("button", { name: "Draw polygon" })
    ).toHaveAttribute("aria-pressed", "false");
    expect(layersOf(map, Polygon)).toHaveLength(1);

    // Drag a corner outwards.
    act(() => dragMarker(handleAt(square[2]), [51.6, 0]));
    await waitFor(() =>
      expect(saved()).toEqual([
        {
          type: "polygon",
          positions: [square[0], square[1], [51.6, 0], square[3]],
        },
      ])
    );

    // Select a corner and delete it with the control.
    expect(
      screen.getByRole("button", { name: "Delete selected point" })
    ).toBeDisabled();
    await waitFor(() => handleAt(square[3]));
    act(() => {
      handleAt(square[3]).fire("click");
    });
    clickButton("Delete selected point");
    await waitFor(() =>
      expect(saved()).toEqual([
        { type: "polygon", positions: [square[0], square[1], [51.6, 0]] },
      ])
    );

    // A triangle can't lose another corner.
    await waitFor(() => handleAt(square[0]));
    act(() => {
      handleAt(square[0]).fire("contextmenu");
    });
    expect(saved()[0]).toMatchObject({ type: "polygon" });
    expect(saved()[0]).toHaveProperty("positions.length", 3);

    // Add a circle further east.
    clickButton("Draw circle");
    clickMap([51.5, 0.2]);
    clickMap([51.51, 0.2]);
    await waitFor(() => expect(saved()).toHaveLength(2));
    expect(saved()[1]).toEqual({
      type: "circle",
      center: [51.5, 0.2],
      radius: latLng(51.5, 0.2).distanceTo([51.51, 0.2]),
    });

    // Fit both zones into view.
    /** Fits the view. */
    const fitBounds = vi.spyOn(map, "fitBounds");
    clickButton("Fit to view");
    /** The fitted bounds. */
    const bounds = fitBounds.mock.calls[0][0];
    if (!(bounds instanceof LatLngBounds)) throw new Error("Not bounds");
    expect(bounds.getWest()).toBeCloseTo(-0.2);
    expect(bounds.getEast()).toBeGreaterThan(0.2);

    // Clear everything.
    clickButton("Clear shapes");
    await waitFor(() => expect(saved()).toEqual([]));
    expect(layersOf(map, Polygon)).toEqual([]);
  });

  it("cancels a shape with Escape without saving it", async () => {
    /** The app. */
    const { map, clickMap, clickButton, saved } = await renderApp();

    clickButton("Draw rectangle");
    clickMap([51.45, -0.2]);
    act(() => {
      map.fire("keydown", {
        originalEvent: new KeyboardEvent("keydown", { key: "Escape" }),
      });
    });
    clickMap([51.55, -0.05]);

    expect(saved()).toEqual([]);
    expect(
      screen.getByRole("button", { name: "Draw rectangle" })
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("loads saved zones from GeoJSON and saves edits back", async () => {
    /** The app, with a rectangle saved earlier. */
    const { saved, handleAt } = await renderApp([
      toGeoJSON({
        type: "rectangle",
        bounds: [
          [51.45, -0.2],
          [51.55, -0.05],
        ],
      }),
    ]);
    expect(saved()).toEqual([
      {
        type: "rectangle",
        bounds: [
          [51.45, -0.2],
          [51.55, -0.05],
        ],
      },
    ]);

    await waitFor(() => handleAt([51.55, -0.05]));
    act(() => dragMarker(handleAt([51.55, -0.05]), [51.6, 0]));

    await waitFor(() =>
      expect(saved()).toEqual([
        {
          type: "rectangle",
          bounds: [
            [51.45, -0.2],
            [51.6, 0],
          ],
        },
      ])
    );
  });
});
