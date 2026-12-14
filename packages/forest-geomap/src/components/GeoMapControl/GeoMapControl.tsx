"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import { useThemeProps } from "@mui/material/styles";
import {
  Control,
  ControlPosition,
  DomEvent,
  DomUtil,
  Map as LeafletMap,
} from "leaflet";
import { ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import useGeoMap from "../../hooks/useGeoMap";
import geoMapControlClasses, {
  GeoMapControlClasses,
  geoMapControlName,
} from "./geoMapControlClasses";

/**
 * Positions Leaflet lacks, centred along an edge of the map.
 */
export type GeoMapControlEdgePosition =
  | "topcenter"
  | "bottomcenter"
  | "middleleft"
  | "middleright";

/**
 * Where a GeoMap control is placed: a corner, the middle of an edge, or
 * `"none"` to render it in place, outside of the map, while still sharing the
 * provider's state.
 */
export type GeoMapControlPosition =
  | ControlPosition
  | GeoMapControlEdgePosition
  | "none";

/**
 * Layout direction of controls with several buttons.
 */
export type GeoMapControlOrientation = "horizontal" | "vertical";

/** Leaflet class pairs of the extra control positions. */
const edgePositions: Record<GeoMapControlEdgePosition, [string, string]> = {
  topcenter: ["top", "center"],
  bottomcenter: ["bottom", "center"],
  middleleft: ["middle", "left"],
  middleright: ["middle", "right"],
};

/**
 * Adds containers for the extra control positions to a map, once.
 * @param map - The Leaflet map.
 */
function addEdgePositions(map: LeafletMap) {
  /** Leaflet's private control containers. */
  const internals = map as LeafletMap & {
    _controlCorners: Record<string, HTMLElement>;
    _controlContainer: HTMLElement;
  };
  for (const [position, [vertical, horizontal]] of Object.entries(
    edgePositions
  )) {
    if (internals._controlCorners[position]) continue;
    internals._controlCorners[position] = DomUtil.create(
      "div",
      `leaflet-${vertical} leaflet-${horizontal}`,
      internals._controlContainer
    );
  }
}

/**
 * GeoMap Control Props
 */
export interface GeoMapControlProps {
  /**
   * Where to place the control, or `"none"` to render it in place.
   * @default "topright"
   */
  position?: GeoMapControlPosition;
  /**
   * Content of the control.
   */
  children?: ReactNode;
  /**
   * Classes added to the component's slots, next to their utility classes.
   * With `position="none"` there is no container, so none apply.
   */
  classes?: Partial<GeoMapControlClasses>;
}

/**
 * Places React content in a corner of the map as a Leaflet control. Clicks and
 * scrolls inside it don't reach the map. Use it to build custom controls.
 */
export default function GeoMapControl(inProps: GeoMapControlProps) {
  /** Props merged with the theme's default props for `ForestGeoMapControl`. */
  const themedProps: GeoMapControlProps = useThemeProps({
    props: inProps,
    name: geoMapControlName,
  });
  /** Shared map state. */
  const { map } = useGeoMap();
  /** Element the content is portalled into. */
  const [container, setContainer] = useState<HTMLElement | null>(null);
  /** Position with its default applied. */
  const position = themedProps.position ?? "topright";
  /** Class names of the control's container. */
  const rootClassName = mergeClasses(
    geoMapControlClasses,
    themedProps.classes
  ).root;

  /** The control's container, whose class follows `classes`. */
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!map || position === "none") return;
    addEdgePositions(map);
    /** The Leaflet control hosting the content. */
    const control = new Control({ position: position as ControlPosition });
    /**
     * Creates the control's container.
     * @returns The container element.
     */
    control.onAdd = () => {
      /** The container element. */
      const element = DomUtil.create("div");
      containerRef.current = element;
      DomEvent.disableClickPropagation(element);
      DomEvent.disableScrollPropagation(element);
      return element;
    };
    control.addTo(map);
    // The container only exists once Leaflet has added the control.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setContainer(control.getContainer() ?? null);
    return () => {
      control.remove();
      setContainer(null);
    };
  }, [map, position]);

  // A separate effect, so a new class doesn't re-add the control and remount
  // its content.
  useEffect(() => {
    containerRef.current?.setAttribute(
      "class",
      `leaflet-control ${rootClassName}`
    );
  }, [container, rootClassName]);

  if (position === "none") return themedProps.children;
  return container ? createPortal(themedProps.children, container) : null;
}

/**
 * Returns the tooltip placement that points into the map for a control's
 * buttons.
 * @param position - Where the control is placed.
 * @param orientation - Layout direction of the control's buttons.
 * @returns The tooltip placement.
 */
export function getControlTooltipPlacement(
  position: GeoMapControlPosition,
  orientation: GeoMapControlOrientation
): "top" | "bottom" | "left" | "right" {
  if (orientation === "horizontal")
    return position.startsWith("bottom") ? "top" : "bottom";
  return position.endsWith("right") ? "left" : "right";
}
