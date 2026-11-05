"use client";

import { useThemeProps } from "@mui/material/styles";
import { latLngBounds } from "leaflet";
import { useCallback, useState } from "react";
import { Polyline, Popup, Tooltip } from "react-leaflet";

import useGeoMapShape, {
  GeoMapShapeProps,
  useStableValue,
} from "../../hooks/useGeoMapShape";
import { GeoMapPolylineShape, GeoMapPosition } from "../../utils/geoMap";
import GeoMapVertexHandles from "../GeoMapVertexHandles";

/**
 * GeoMap Polyline Props
 */
export interface GeoMapPolylineProps extends GeoMapShapeProps<GeoMapPolylineShape> {
  /**
   * Vertices as `[latitude, longitude]` pairs.
   */
  positions: GeoMapPosition[];
  /**
   * Fewest vertices allowed while editing.
   * @default 2
   */
  minVertices?: number;
  /**
   * Most vertices allowed while editing. Midpoint handles are hidden once it
   * is reached.
   */
  maxVertices?: number;
}

/**
 * An open line. With `editable`, drag vertices to move them, drag midpoints to insert
 * vertices, and right-click a vertex (or select it and press Delete) to remove
 * it. Render inside a `GeoMap`.
 */
export default function GeoMapPolyline(inProps: GeoMapPolylineProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapPolylineProps = useThemeProps({
    props: inProps,
    name: "ForestGeoMapPolyline",
  });
  /** Props, destructured for hook dependencies. */
  const { editable, onChange, popup, tooltip, tooltipPermanent, maxVertices } =
    themedProps;
  /** Fewest vertices allowed. */
  const minVertices = themedProps.minVertices ?? 2;
  /** Vertices, stable while their values are unchanged. */
  const positions = useStableValue(themedProps.positions);
  /** Vertices while a handle is being dragged. */
  const [draft, setDraft] = useState<GeoMapPosition[] | null>(null);

  /**
   * Finishes an edit.
   * @param next - The edited vertices.
   */
  const commit = useCallback(
    (next: GeoMapPosition[]) => {
      setDraft(null);
      onChange?.({ type: "polyline", positions: next });
    },
    [onChange]
  );

  /** Bounds of the committed vertices. */
  const getBounds = useCallback(
    () => (positions.length ? latLngBounds(positions) : null),
    [positions]
  );
  /**
   * Deletes a vertex, if enough remain.
   * @param index - Index of the vertex.
   */
  const deleteVertex = useCallback(
    (index: number) => {
      if (positions.length > minVertices)
        commit(positions.filter((_, i) => i !== index));
    },
    [positions, minVertices, commit]
  );
  /** Shared shape behaviour. */
  const { id, color, pathOptions, eventHandlers } = useGeoMapShape(
    themedProps,
    getBounds,
    editable ? deleteVertex : undefined
  );
  /** Vertices to draw, following the draft. */
  const drawn = useStableValue(draft ?? positions);

  if (themedProps.hidden) return null;

  return (
    <>
      <Polyline
        eventHandlers={eventHandlers}
        pathOptions={pathOptions}
        positions={drawn}
      >
        {popup !== undefined && <Popup>{popup}</Popup>}
        {tooltip !== undefined && (
          <Tooltip permanent={tooltipPermanent}>{tooltip}</Tooltip>
        )}
      </Polyline>
      {editable && (
        <GeoMapVertexHandles
          closed={false}
          color={color}
          maxVertices={maxVertices}
          minVertices={minVertices}
          onCommit={commit}
          onDraft={setDraft}
          positions={positions}
          shapeId={id}
        />
      )}
    </>
  );
}
