"use client";

import { Control, ControlPosition, DomEvent, DomUtil } from "leaflet";
import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";

import useGeoMap from "../../hooks/useGeoMap";

/**
 * Where a GeoMap control is placed. `"none"` renders it in place, outside of
 * the map, while still sharing the provider's state.
 */
export type GeoMapControlPosition = ControlPosition | "none";

/**
 * GeoMap Control Props
 */
export interface GeoMapControlProps {
  /**
   * Corner of the map to place the control in, or `"none"` to render it in
   * place.
   * @default "topright"
   */
  position?: GeoMapControlPosition;
  /**
   * Content of the control.
   */
  children?: ReactNode;
}

/**
 * Places React content in a corner of the map as a Leaflet control. Clicks and
 * scrolls inside it don't reach the map. Use it to build custom controls.
 */
export default function GeoMapControl(props: GeoMapControlProps) {
  /** Shared map state. */
  const { map } = useGeoMap();
  /** Element the content is portalled into. */
  const [container, setContainer] = useState<HTMLElement | null>(null);
  /** Position with its default applied. */
  const position = props.position ?? "topright";

  useEffect(() => {
    if (!map || position === "none") return;
    /** The Leaflet control hosting the content. */
    const control = new Control({ position });
    /**
     * Creates the control's container.
     * @returns The container element.
     */
    control.onAdd = () => {
      /** The container element. */
      const element = DomUtil.create("div");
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

  if (position === "none") return props.children;
  return container ? createPortal(props.children, container) : null;
}
