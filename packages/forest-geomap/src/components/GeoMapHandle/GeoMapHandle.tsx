"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import { useThemeProps } from "@mui/material/styles";
import {
  divIcon,
  LatLng,
  latLng,
  LeafletEvent,
  Marker as LeafletMarker,
} from "leaflet";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Marker } from "react-leaflet";

import useGeoMap from "../../hooks/useGeoMap";
import { GeoMapPosition } from "../../utils/geoMap";
import geoMapClasses from "../GeoMap/geoMapClasses";
import geoMapHandleClasses, {
  GeoMapHandleClasses,
  geoMapHandleName,
} from "./geoMapHandleClasses";

/**
 * GeoMap Handle Props
 */
export interface GeoMapHandleProps {
  /**
   * Position of the handle.
   */
  position: GeoMapPosition;
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapHandleClasses>;
  /**
   * CSS colour of the handle's border.
   */
  color: string;
  /**
   * `"midpoint"` handles are smaller and faded, and insert a vertex.
   * @default "vertex"
   */
  variant?: "vertex" | "midpoint";
  /**
   * Whether the handle is selected.
   * @default false
   */
  selected?: boolean;
  /**
   * Accessible title of the handle, e.g. "Vertex 2 of 5". Give every handle
   * one: it names the handle for screen readers.
   */
  title?: string;
  /**
   * Called continuously while the handle is dragged.
   */
  onDrag?: (position: GeoMapPosition) => void;
  /**
   * Called when the handle is dropped.
   */
  onDragEnd?: (position: GeoMapPosition) => void;
  /**
   * Called when the handle is clicked.
   */
  onClick?: () => void;
  /**
   * Called when the handle is right-clicked.
   */
  onContextMenu?: () => void;
}

/**
 * Reads a dragged marker's position.
 * @param event - The marker's drag event.
 * @returns The marker's position.
 */
function draggedPosition(event: LeafletEvent): GeoMapPosition {
  /** The marker's position. */
  const position: LatLng = (event.target as LeafletMarker).getLatLng();
  return [position.lat, position.lng];
}

/**
 * A draggable handle for editing shapes. Use it to build custom editable
 * shapes. Render inside a `GeoMap`. When dropped, the handle returns to
 * `position` unless the parent updates it, so rejected edits snap back.
 * Handles are focusable buttons: the arrow keys move one by 10 pixels (1
 * with Shift), calling `onDrag` and `onDragEnd`, and Enter or Space calls
 * `onClick`.
 */
export default function GeoMapHandle(inProps: GeoMapHandleProps) {
  /** Props merged with the theme's default props for `ForestGeoMapHandle`. */
  const themedProps: GeoMapHandleProps = useThemeProps({
    props: inProps,
    name: geoMapHandleName,
  });
  /** Latitude and longitude, compared by value. */
  const [lat, lng] = themedProps.position;
  /** Props, destructured for hook dependencies. */
  const { color, selected, onDrag, onDragEnd, onClick, onContextMenu } =
    themedProps;
  /** Whether the handle inserts a vertex. */
  const midpoint = themedProps.variant === "midpoint";
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapHandleClasses, themedProps.classes);
  /** Classes of the handle element. */
  const className = [
    geoMapClasses.handle,
    classes.root,
    midpoint ? geoMapClasses.handleMidpoint : "",
    midpoint ? classes.midpoint : "",
    selected ? geoMapClasses.handleSelected : "",
    selected ? classes.selected : "",
  ]
    .filter(Boolean)
    .join(" ");

  /** Marker position, stable while the coordinates are unchanged. */
  const position = useMemo(() => latLng(lat, lng), [lat, lng]);

  /** The Leaflet marker. */
  const markerRef = useRef<LeafletMarker>(null);
  /** The map, for moving the handle by screen pixels. */
  const { map } = useGeoMap();
  /** Number of drops, so each drop re-renders with the parent's update. */
  const [drops, setDrops] = useState(0);
  // Leaflet leaves a dropped marker where it was dropped. Move it to
  // `position` after the drop's render: the new position if the parent
  // accepted the edit, or back where it was if not.
  useLayoutEffect(() => {
    if (drops) markerRef.current?.setLatLng(position);
  }, [drops, position]);

  /** Leaflet icon of the handle. */
  const icon = useMemo(() => {
    /** Diameter in pixels. */
    const size = midpoint ? 10 : 14;
    /** Handle element. */
    const element = document.createElement("div");
    element.className = className;
    element.style.color = color;
    return divIcon({
      className: "",
      html: element,
      iconSize: [size, size],
    });
  }, [midpoint, className, color]);

  /** Marker event handlers. */
  const eventHandlers = useMemo(
    () => ({
      /**
       * Reports the position while dragging.
       * @param event - The drag event.
       */
      drag: (event: LeafletEvent) => onDrag?.(draggedPosition(event)),
      /**
       * Reports the final position.
       * @param event - The drag end event.
       */
      dragend: (event: LeafletEvent) => {
        setDrops((count) => count + 1);
        onDragEnd?.(draggedPosition(event));
      },
      /** Reports the click. */
      click: () => onClick?.(),
      /** Reports the right-click. */
      contextmenu: () => onContextMenu?.(),
    }),
    [onDrag, onDragEnd, onClick, onContextMenu]
  );

  useEffect(() => {
    /** The handle's element, recreated when its icon changes. */
    const element = markerRef.current?.getElement();
    if (!element || !map) return;
    /**
     * Moves the handle with the arrow keys, 10 pixels at a time or 1 with
     * Shift, and reports Enter and Space as clicks.
     *
     * @param event - The key event.
     */
    const onKeyDown = (event: KeyboardEvent) => {
      /** Screen offset of each arrow key. */
      const step = event.shiftKey ? 1 : 10;
      /** The offset for this key, if it is an arrow key. */
      const offset = {
        ArrowUp: [0, -step],
        ArrowDown: [0, step],
        ArrowLeft: [-step, 0],
        ArrowRight: [step, 0],
      }[event.key];
      if (offset) {
        /** The new position. */
        const moved = map.containerPointToLatLng(
          map.latLngToContainerPoint(position).add([offset[0], offset[1]])
        );
        /** The new position as a GeoMap position. */
        const next: GeoMapPosition = [moved.lat, moved.lng];
        onDrag?.(next);
        onDragEnd?.(next);
      } else if (event.key === "Enter" || event.key === " ") {
        onClick?.();
      } else {
        return;
      }
      // Keep the map from panning or scrolling as well.
      event.preventDefault();
      event.stopPropagation();
    };
    element.addEventListener("keydown", onKeyDown);
    return () => element.removeEventListener("keydown", onKeyDown);
  }, [map, icon, position, onDrag, onDragEnd, onClick]);

  return (
    <Marker
      draggable
      eventHandlers={eventHandlers}
      icon={icon}
      position={position}
      ref={markerRef}
      title={themedProps.title}
      zIndexOffset={2000}
    />
  );
}
