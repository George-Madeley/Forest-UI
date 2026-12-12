import { createTheme } from "@mui/material/styles";
import { latLng, Marker } from "leaflet";
import { useState } from "react";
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
import GeoMapHandle, { GeoMapHandleProps } from "./GeoMapHandle";
import geoMapHandleClasses from "./geoMapHandleClasses";

/** A handle in central London. */
const props: GeoMapHandleProps = { position: [51.5, -0.12], color: "red" };

/**
 * Renders a handle in a map and waits for its marker.
 *
 * @param overrides - Handle props.
 * @returns The render result and helpers to read the marker.
 */
async function renderHandle(overrides: Partial<GeoMapHandleProps> = {}) {
  /** The rendered map. */
  const rendered = renderMap(<GeoMapHandle {...props} {...overrides} />);

  /**
   * Returns the handle's marker.
   *
   * @returns The marker.
   */
  const marker = () => {
    /** The map. */
    const map = rendered.geoMap().map;
    /** The marker. */
    const [only] = map ? layersOf(map, Marker) : [];
    if (!only) throw new Error("No marker");
    return only;
  };

  /**
   * Returns the handle's element inside the marker icon.
   *
   * @returns The element.
   */
  const handle = () => marker().getElement()?.firstElementChild;

  await waitFor(() => expect(marker()).toBeDefined());
  return { ...rendered, marker, handle };
}

describe("GeoMapHandle", () => {
  it("places a draggable marker above other markers", async () => {
    /** The rendered handle. */
    const { marker } = await renderHandle({ title: "Move" });

    expect(marker().getLatLng()).toEqual(latLng(51.5, -0.12));
    expect(marker().options).toMatchObject({
      draggable: true,
      title: "Move",
      zIndexOffset: 2000,
    });
    expect(marker().getElement()).toHaveAttribute("title", "Move");
  });

  it("draws a 14-pixel vertex handle in its colour", async () => {
    /** The rendered handle. */
    const { marker, handle } = await renderHandle();

    expect(handle()).toHaveClass(
      geoMapClasses.handle,
      geoMapHandleClasses.root
    );
    expect(handle()).not.toHaveClass(geoMapClasses.handleMidpoint);
    expect(handle()).toHaveStyle({ color: "rgb(255, 0, 0)" });
    expect(marker().getElement()).toHaveStyle({ width: "14px" });
  });

  it("draws a smaller, faded midpoint handle", async () => {
    /** The rendered handle. */
    const { marker, handle } = await renderHandle({ variant: "midpoint" });

    expect(handle()).toHaveClass(
      geoMapClasses.handleMidpoint,
      geoMapHandleClasses.midpoint
    );
    expect(marker().getElement()).toHaveStyle({ width: "10px" });
  });

  it("marks a selected handle, and follows changes to its look", async () => {
    /** The rendered handle. */
    const { handle, rerenderMap } = await renderHandle();
    expect(handle()).not.toHaveClass(geoMapClasses.handleSelected);

    rerenderMap(<GeoMapHandle {...props} color="blue" selected />);

    await waitFor(() =>
      expect(handle()).toHaveClass(
        geoMapClasses.handleSelected,
        geoMapHandleClasses.selected
      )
    );
    expect(handle()).toHaveStyle({ color: "rgb(0, 0, 255)" });
  });

  it("reads default props from the theme", async () => {
    renderMap(<GeoMapHandle {...props} />, {
      theme: createTheme({
        components: {
          ForestGeoMapHandle: {
            defaultProps: { variant: "midpoint", title: "Drag" },
          },
        },
      }),
    });

    await waitFor(() =>
      expect(
        document.querySelector(`.${geoMapHandleClasses.midpoint}`)
      ).not.toBeNull()
    );
    expect(document.querySelector('[title="Drag"]')).not.toBeNull();
  });

  it("follows changes to its position", async () => {
    /** The rendered handle. */
    const { marker, rerenderMap } = await renderHandle();

    rerenderMap(<GeoMapHandle {...props} position={[52, 0]} />);

    await waitFor(() => expect(marker().getLatLng()).toEqual(latLng(52, 0)));
  });

  it("reports its position while dragged and when dropped", async () => {
    /** Drag callback. */
    const onDrag = vi.fn();
    /** Drop callback. */
    const onDragEnd = vi.fn();
    /** The rendered handle. */
    const { marker } = await renderHandle({ onDrag, onDragEnd });

    act(() => dragMarker(marker(), [51.6, -0.2]));

    expect(onDrag).toHaveBeenCalledWith([51.6, -0.2]);
    expect(onDragEnd).toHaveBeenCalledExactlyOnceWith([51.6, -0.2]);
  });

  it("snaps back when dropped, unless the parent moves it", async () => {
    /** The rendered handle. */
    const { marker } = await renderHandle();

    act(() => dragMarker(marker(), [51.6, -0.2]));

    await waitFor(() =>
      expect(marker().getLatLng()).toEqual(latLng(51.5, -0.12))
    );
  });

  it("stays where it is dropped when the parent accepts the move", async () => {
    /**
     * Holds the handle's position in state, as a shape would.
     *
     * @returns The handle.
     */
    function Accepting() {
      /** The handle's position. */
      const [position, setPosition] = useState<GeoMapPosition>([51.5, -0.12]);
      return (
        <GeoMapHandle color="red" onDragEnd={setPosition} position={position} />
      );
    }
    /** The rendered map. */
    const rendered = renderMap(<Accepting />);
    await waitFor(() =>
      expect(layersOf(rendered.geoMap().map!, Marker)).toHaveLength(1)
    );
    /** The marker. */
    const [marker] = layersOf(rendered.geoMap().map!, Marker);

    act(() => dragMarker(marker, [51.6, -0.2]));
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(marker.getLatLng()).toEqual(latLng(51.6, -0.2));
  });

  it("reports clicks and right-clicks", async () => {
    /** Click callback. */
    const onClick = vi.fn();
    /** Right-click callback. */
    const onContextMenu = vi.fn();
    /** The rendered handle. */
    const { marker } = await renderHandle({ onClick, onContextMenu });

    act(() => {
      marker().fire("click");
      marker().fire("contextmenu");
    });

    expect(onClick).toHaveBeenCalledOnce();
    expect(onContextMenu).toHaveBeenCalledOnce();
  });

  it("is a focusable, named button", async () => {
    /** The rendered handle. */
    const { marker } = await renderHandle({ title: "Vertex 1 of 3" });
    /** The handle's element. */
    const element = marker().getElement();

    expect(element).toHaveAttribute("role", "button");
    expect(element).toHaveAttribute("tabindex", "0");
    expect(element).toHaveAccessibleName("Vertex 1 of 3");
  });

  it("moves with the arrow keys, by less with Shift", async () => {
    /** Movement callbacks. */
    const onDrag = vi.fn();
    /** Drop callback. */
    const onDragEnd = vi.fn();
    /** The rendered handle. */
    const { marker, geoMap } = await renderHandle({ onDrag, onDragEnd });
    /** The map. */
    const map = geoMap().map;
    if (!map) throw new Error("No map");
    /** The handle's position on screen. */
    const start = map.latLngToContainerPoint(props.position);

    fireEvent.keyDown(marker().getElement()!, { key: "ArrowRight" });
    /** Where the handle was moved to, on screen. */
    const moved = map.latLngToContainerPoint(onDragEnd.mock.lastCall![0]);
    expect(moved.x - start.x).toBeCloseTo(10, 0);
    expect(moved.y - start.y).toBeCloseTo(0, 0);
    expect(onDrag).toHaveBeenCalledWith(onDragEnd.mock.lastCall![0]);

    fireEvent.keyDown(marker().getElement()!, {
      key: "ArrowUp",
      shiftKey: true,
    });
    /** Where the second move went, on screen. */
    const up = map.latLngToContainerPoint(onDragEnd.mock.lastCall![0]);
    expect(up.y - start.y).toBeCloseTo(-1, 0);
  });

  it.each(["Enter", " "])("reports %j as a click", async (key) => {
    /** Click callback. */
    const onClick = vi.fn();
    /** The rendered handle. */
    const { marker } = await renderHandle({ onClick });

    fireEvent.keyDown(marker().getElement()!, { key });

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("adds classes to its slots", async () => {
    await renderHandle({ classes: { root: "mine" } });

    expect(document.querySelector(`.${geoMapHandleClasses.root}`)).toHaveClass(
      "mine"
    );
  });
});

describe("GeoMapHandle accessibility", () => {
  it("has no violations", async () => {
    await renderHandle({ title: "Move" });

    await expectNoA11yViolations();
  });
});
