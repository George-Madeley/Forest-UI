import { createTheme } from "@mui/material/styles";
import { Marker } from "leaflet";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { dragMarker, layersOf } from "../../../tests/utils/leaflet";
import {
  act,
  fireEvent,
  renderMap,
  waitFor,
} from "../../../tests/utils/render";
import { GeoMapPosition } from "../../utils/geoMap";
import geoMapClasses from "../GeoMap/geoMapClasses";
import GeoMapVertexHandles, {
  GeoMapVertexHandlesProps,
} from "./GeoMapVertexHandles";

/** A square's corners. */
const square: GeoMapPosition[] = [
  [0, 0],
  [0, 2],
  [2, 2],
  [2, 0],
];

/**
 * Renders vertex handles in a map and waits for them.
 *
 * @param overrides - Handle props.
 * @returns The render result, the callbacks and helpers to find handles.
 */
async function renderHandles(
  overrides: Partial<GeoMapVertexHandlesProps> = {}
) {
  /** Called while dragging. */
  const onDraft = vi.fn();
  /** Called when an edit is finished. */
  const onCommit = vi.fn();
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapVertexHandles
      closed
      color="red"
      minVertices={3}
      onCommit={onCommit}
      onDraft={onDraft}
      positions={square}
      shapeId="square"
      {...overrides}
    />,
    { mapProps: { center: [1, 1], zoom: 6 } }
  );

  /**
   * Returns the handles.
   *
   * @returns The markers.
   */
  const markers = () => {
    /** The map. */
    const map = rendered.geoMap().map;
    return map ? layersOf(map, Marker) : [];
  };

  /**
   * Returns whether a handle is a midpoint.
   *
   * @param marker - The handle.
   * @returns `true` for a midpoint.
   */
  const isMidpoint = (marker: Marker) =>
    Boolean(
      marker.getElement()?.querySelector(`.${geoMapClasses.handleMidpoint}`)
    );

  /**
   * Finds the handle at a position.
   *
   * @param position - The position.
   * @returns The handle.
   */
  const at = (position: GeoMapPosition) => {
    /** The handle. */
    const marker = markers().find((layer) =>
      layer.getLatLng().equals(position)
    );
    if (!marker) throw new Error(`No handle at ${position.join(", ")}`);
    return marker;
  };

  await waitFor(() => expect(markers()).not.toEqual([]));
  return { ...rendered, onDraft, onCommit, markers, isMidpoint, at };
}

describe("GeoMapVertexHandles", () => {
  it("reads default props from the theme", async () => {
    renderMap(
      <GeoMapVertexHandles
        closed
        color="red"
        minVertices={3}
        onCommit={vi.fn()}
        onDraft={vi.fn()}
        positions={square}
        shapeId="square"
      />,
      {
        mapProps: { center: [1, 1], zoom: 6 },
        theme: createTheme({
          components: {
            ForestGeoMapVertexHandles: { defaultProps: { maxVertices: 4 } },
          },
        }),
      }
    );

    await waitFor(() =>
      expect(
        document.querySelectorAll(`.${geoMapClasses.handle}`)
      ).toHaveLength(4)
    );
    expect(
      document.querySelector(`.${geoMapClasses.handleMidpoint}`)
    ).toBeNull();
  });

  it("puts a handle on every vertex and the middle of every edge of a closed shape", async () => {
    /** The rendered handles. */
    const { markers, isMidpoint } = await renderHandles();

    expect(markers().filter((marker) => !isMidpoint(marker))).toHaveLength(4);
    expect(
      markers()
        .filter(isMidpoint)
        .map((marker) => marker.getLatLng())
        .map(({ lat, lng }) => [lat, lng])
    ).toEqual([
      [0, 1],
      [1, 2],
      [2, 1],
      [1, 0],
    ]);
  });

  it("leaves out the closing edge of an open shape", async () => {
    /** The rendered handles. */
    const { markers, isMidpoint } = await renderHandles({ closed: false });

    expect(markers().filter(isMidpoint)).toHaveLength(3);
  });

  it("has no midpoints once maxVertices is reached", async () => {
    /** The rendered handles. */
    const { markers, isMidpoint } = await renderHandles({ maxVertices: 4 });

    expect(markers().filter(isMidpoint)).toEqual([]);
  });

  it("passes a draft while a vertex is dragged, and commits it when dropped", async () => {
    /** The rendered handles. */
    const { at, onDraft, onCommit } = await renderHandles();
    /** The dragged corner. */
    const corner = at([2, 2]);

    act(() => dragMarker(corner, [3, 3], false));
    expect(onDraft).toHaveBeenLastCalledWith([
      [0, 0],
      [0, 2],
      [3, 3],
      [2, 0],
    ]);
    expect(onCommit).not.toHaveBeenCalled();

    act(() => corner.fire("dragend"));
    expect(onCommit).toHaveBeenCalledExactlyOnceWith([
      [0, 0],
      [0, 2],
      [3, 3],
      [2, 0],
    ]);
  });

  it("inserts a vertex after the edge's first end when a midpoint is dragged", async () => {
    /** The rendered handles. */
    const { at, onDraft, onCommit } = await renderHandles();

    act(() => dragMarker(at([1, 0]), [1, -1]));

    expect(onDraft).toHaveBeenCalledWith([
      [0, 0],
      [0, 2],
      [2, 2],
      [2, 0],
      [1, -1],
    ]);
    expect(onCommit).toHaveBeenCalledExactlyOnceWith([
      [0, 0],
      [0, 2],
      [2, 2],
      [2, 0],
      [1, -1],
    ]);
  });

  it("names each vertex and midpoint handle", async () => {
    /** The rendered handles. */
    const { at, markers } = await renderHandles();

    expect(at([0, 2]).getElement()).toHaveAccessibleName("Vertex 2 of 4");
    expect(
      markers().filter(
        (marker) =>
          marker.getElement()?.getAttribute("title") === "Insert vertex"
      )
    ).toHaveLength(4);
  });

  it("selects a vertex with Enter", async () => {
    /** The rendered handles. */
    const { at, geoMap } = await renderHandles();

    act(() => {
      fireEvent.keyDown(at([2, 2]).getElement()!, { key: "Enter" });
    });

    expect(geoMap().selectedVertex).toEqual({ shape: "square", index: 2 });
  });

  it("selects a vertex when clicked", async () => {
    /** The rendered handles. */
    const { at, geoMap } = await renderHandles();

    act(() => {
      at([0, 2]).fire("click");
    });

    expect(geoMap().selectedVertex).toEqual({ shape: "square", index: 1 });
  });

  it("deletes a vertex when right-clicked, down to minVertices", async () => {
    /** The rendered handles. */
    const { at, onCommit, rerenderMap } = await renderHandles();

    act(() => {
      at([0, 2]).fire("contextmenu");
    });
    expect(onCommit).toHaveBeenCalledExactlyOnceWith([
      [0, 0],
      [2, 2],
      [2, 0],
    ]);

    rerenderMap(
      <GeoMapVertexHandles
        closed
        color="red"
        minVertices={3}
        onCommit={onCommit}
        onDraft={vi.fn()}
        positions={square.slice(0, 3)}
        shapeId="square"
      />
    );
    await waitFor(() => expect(() => at([2, 0])).toThrow());
    act(() => {
      at([0, 0]).fire("contextmenu");
    });
    expect(onCommit).toHaveBeenCalledOnce();
  });

  it("clears its own selection when vertices are added or removed, but not another shape's", async () => {
    /** The rendered handles. */
    const { at, geoMap } = await renderHandles();
    act(() => {
      at([2, 0]).fire("click");
    });

    act(() => {
      at([0, 2]).fire("contextmenu");
    });
    expect(geoMap().selectedVertex).toBeNull();

    act(() => geoMap().setSelectedVertex({ shape: "other", index: 0 }));
    act(() => dragMarker(at([0, 1]), [-1, 1]));
    expect(geoMap().selectedVertex).toEqual({ shape: "other", index: 0 });
  });

  it("keeps the selection when a vertex is only moved", async () => {
    /** The rendered handles. */
    const { at, geoMap } = await renderHandles();
    act(() => {
      at([2, 0]).fire("click");
    });

    act(() => dragMarker(at([2, 2]), [3, 3]));

    expect(geoMap().selectedVertex).toEqual({ shape: "square", index: 3 });
  });

  it("marks the selected vertex", async () => {
    /** The rendered handles. */
    const { at } = await renderHandles();

    act(() => {
      at([2, 0]).fire("click");
    });

    await waitFor(() =>
      expect(
        at([2, 0])
          .getElement()
          ?.querySelector(`.${geoMapClasses.handleSelected}`)
      ).not.toBeNull()
    );
    expect(
      at([0, 0]).getElement()?.querySelector(`.${geoMapClasses.handleSelected}`)
    ).toBeNull();
  });
});

describe("GeoMapVertexHandles accessibility", () => {
  it("has no violations", async () => {
    await renderHandles();

    await expectNoA11yViolations();
  });

  it("has no violations with a vertex selected", async () => {
    /** The rendered handles. */
    const { at } = await renderHandles();

    act(() => {
      at([2, 0]).fire("click");
    });
    await waitFor(() =>
      expect(
        at([2, 0])
          .getElement()
          ?.querySelector(`.${geoMapClasses.handleSelected}`)
      ).not.toBeNull()
    );

    await expectNoA11yViolations();
  });
});
