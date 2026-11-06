"use client";

import {
  divIcon,
  LatLng,
  latLng,
  LeafletEvent,
  Marker as LeafletMarker,
} from "leaflet";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Marker } from "react-leaflet";

import { GeoMapPosition } from "../../utils/geoMap";
import geoMapClasses from "../GeoMap/geoMapClasses";

/**
 * GeoMap Handle Props
 */
export interface GeoMapHandleProps {
  /**
   * Position of the handle.
   */
  position: GeoMapPosition;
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
   * Accessible title of the handle.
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
 */
export default function GeoMapHandle(props: GeoMapHandleProps) {
  /** Latitude and longitude, compared by value. */
  const [lat, lng] = props.position;
  /** Props, destructured for hook dependencies. */
  const { color, selected, onDrag, onDragEnd, onClick, onContextMenu } = props;
  /** Whether the handle inserts a vertex. */
  const midpoint = props.variant === "midpoint";

  /** Marker position, stable while the coordinates are unchanged. */
  const position = useMemo(() => latLng(lat, lng), [lat, lng]);

  /** The Leaflet marker. */
  const markerRef = useRef<LeafletMarker>(null);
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
    /** Classes of the handle element. */
    const className = [
      geoMapClasses.handle,
      midpoint ? geoMapClasses.handleMidpoint : "",
      selected ? geoMapClasses.handleSelected : "",
    ].join(" ");
    /** Handle element. */
    const element = document.createElement("div");
    element.className = className;
    element.style.color = color;
    return divIcon({
      className: "",
      html: element,
      iconSize: [size, size],
    });
  }, [midpoint, selected, color]);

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

  return (
    <Marker
      draggable
      eventHandlers={eventHandlers}
      icon={icon}
      keyboard={false}
      position={position}
      ref={markerRef}
      title={props.title}
      zIndexOffset={2000}
    />
  );
}
