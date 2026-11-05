"use client";

import type { LatLngBounds, PathOptions } from "leaflet";
import { ReactNode, useEffect, useId, useMemo } from "react";

import useGeoMap from "./useGeoMap";
import useGeoMapColor, { GeoMapColor } from "./useGeoMapColor";

/**
 * Props shared by every GeoMap shape component.
 */
export interface GeoMapShapeProps<Shape> {
  /**
   * Unique id of the shape, used for vertex selection.
   * @default a generated id
   */
  id?: string;
  /**
   * Colour of the shape: a palette key or any CSS colour.
   * @default "primary"
   */
  color?: GeoMapColor;
  /**
   * Whether the outline is dashed.
   * @default false
   */
  dashed?: boolean;
  /**
   * Outline width in pixels.
   * @default 3
   */
  weight?: number;
  /**
   * Opacity of the fill, from 0 to 1.
   * @default 0.2
   */
  fillOpacity?: number;
  /**
   * Content of the popup shown when the shape is clicked.
   */
  popup?: ReactNode;
  /**
   * Content of the tooltip shown over the shape.
   */
  tooltip?: ReactNode;
  /**
   * Whether the tooltip is always shown, rather than only on hover.
   * @default false
   */
  tooltipPermanent?: boolean;
  /**
   * Hides the shape without unmounting it.
   * @default false
   */
  hidden?: boolean;
  /**
   * Whether the shape shows drag handles for editing. Changes are reported
   * through `onChange`.
   * @default false
   */
  editable?: boolean;
  /**
   * Called with the edited shape when a handle is dropped or a vertex is
   * deleted. Coordinates are at full precision.
   */
  onChange?: (shape: Shape) => void;
  /**
   * Called when the shape is clicked.
   */
  onClick?: (id: string) => void;
}

/**
 * Shared behaviour of GeoMap shapes: colour, path options, click handling, and
 * registration for fitting into view.
 * @param props - The shape component's props.
 * @param getBounds - Returns the shape's bounds. Memoise it.
 * @param deleteVertex - Deletes a vertex, for polygons and polylines.
 * @returns The shape's id, resolved colour, path options, and event handlers.
 */
export default function useGeoMapShape<Shape>(
  props: GeoMapShapeProps<Shape>,
  getBounds: () => LatLngBounds | null,
  deleteVertex?: (index: number) => void
) {
  /** Fallback id. */
  const generatedId = useId();
  /** Id of the shape. */
  const id = props.id ?? generatedId;
  /** Resolved colour. */
  const color = useGeoMapColor(props.color ?? "primary");
  /** Shared map state. */
  const { registerFeature } = useGeoMap();
  /** Props, destructured for hook dependencies. */
  const { hidden, dashed, weight, fillOpacity, onClick } = props;

  useEffect(() => {
    if (hidden) return;
    return registerFeature({ id, kind: "shape", getBounds, deleteVertex });
  }, [registerFeature, id, hidden, getBounds, deleteVertex]);

  /** Leaflet path style. */
  const pathOptions = useMemo<PathOptions>(
    () => ({
      color,
      weight: weight ?? 3,
      fillOpacity: fillOpacity ?? 0.2,
      dashArray: dashed ? "6 6" : undefined,
    }),
    [color, weight, fillOpacity, dashed]
  );

  /** Path event handlers. */
  const eventHandlers = useMemo(
    () => ({
      /** Reports the click. */
      click: () => onClick?.(id),
    }),
    [onClick, id]
  );

  return { id, color, pathOptions, eventHandlers };
}

/**
 * Returns `value`, keeping the same instance while its JSON is unchanged. Stops
 * react-leaflet from moving layers, and interrupting drags, when a parent
 * re-renders with equal but new arrays.
 * @param value - A JSON-serialisable value.
 * @returns A value-stable copy of `value`.
 */
export function useStableValue<T>(value: T): T {
  /** JSON of the value. */
  const json = JSON.stringify(value);
  return useMemo(() => JSON.parse(json) as T, [json]);
}
