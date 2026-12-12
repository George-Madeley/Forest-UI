"use client";

import { useThemeProps } from "@mui/material/styles";

import useGeoMap from "../../hooks/useGeoMap";
import { GeoMapPosition } from "../../utils/geoMap";
import GeoMapHandle from "../GeoMapHandle";

/**
 * GeoMap Vertex Handles Props
 */
export interface GeoMapVertexHandlesProps {
  /**
   * Id of the shape, used for vertex selection.
   */
  shapeId: string;
  /**
   * Committed vertices. Handles stay here while dragging; the shape follows
   * the draft instead.
   */
  positions: GeoMapPosition[];
  /**
   * Whether the last vertex connects back to the first.
   */
  closed: boolean;
  /**
   * CSS colour of the handles.
   */
  color: string;
  /**
   * Fewest vertices allowed; deleting stops here.
   */
  minVertices: number;
  /**
   * Most vertices allowed; midpoint handles are hidden once reached.
   */
  maxVertices?: number;
  /**
   * Called while a handle is dragged with the draft vertices.
   */
  onDraft: (positions: GeoMapPosition[]) => void;
  /**
   * Called with the new vertices when an edit is finished.
   */
  onCommit: (positions: GeoMapPosition[]) => void;
}

/**
 * The component name used for theming and registering default props.
 */
export const geoMapVertexHandlesName = "ForestGeoMapVertexHandles" as const;

/**
 * Drag handles for every vertex of a polygon or polyline, plus midpoint
 * handles that insert a vertex. Clicking a vertex selects it; right-clicking
 * deletes it.
 *
 * @param inProps - The handles' props.
 * @returns The handles.
 */
export default function GeoMapVertexHandles(inProps: GeoMapVertexHandlesProps) {
  /** Props merged with the theme's default props for `ForestGeoMapVertexHandles`. */
  const themedProps: GeoMapVertexHandlesProps = useThemeProps({
    props: inProps,
    name: geoMapVertexHandlesName,
  });
  /** Props, destructured for readability. */
  const { shapeId, positions, closed, color, minVertices, maxVertices } =
    themedProps;
  /** Edit callbacks. */
  const { onDraft, onCommit } = themedProps;
  /** Shared map state. */
  const { selectedVertex, setSelectedVertex } = useGeoMap();

  /**
   * Returns the vertices with one replaced.
   * @param index - Index of the vertex to replace.
   * @param position - The new position.
   * @returns The new vertices.
   */
  const replace = (index: number, position: GeoMapPosition) =>
    positions.map((p, i) => (i === index ? position : p));

  /**
   * Returns the vertices with one inserted.
   * @param index - Index to insert at.
   * @param position - The new vertex.
   * @returns The new vertices.
   */
  const insert = (index: number, position: GeoMapPosition) => [
    ...positions.slice(0, index),
    position,
    ...positions.slice(index),
  ];

  /**
   * Commits vertices that were added or removed. Indices after the change
   * shift, so this shape's vertex selection is cleared.
   * @param next - The new vertices.
   */
  const commitResize = (next: GeoMapPosition[]) => {
    if (selectedVertex?.shape === shapeId) setSelectedVertex(null);
    onCommit(next);
  };

  /** Number of edges that get a midpoint handle. */
  const edges =
    maxVertices !== undefined && positions.length >= maxVertices
      ? 0
      : closed
        ? positions.length
        : positions.length - 1;

  return (
    <>
      {positions.map((position, index) => (
        <GeoMapHandle
          color={color}
          key={`vertex-${index}`}
          onClick={() => setSelectedVertex({ shape: shapeId, index })}
          onContextMenu={() => {
            if (positions.length > minVertices)
              commitResize(positions.filter((_, i) => i !== index));
          }}
          onDrag={(p) => onDraft(replace(index, p))}
          onDragEnd={(p) => onCommit(replace(index, p))}
          position={position}
          selected={
            selectedVertex?.shape === shapeId && selectedVertex.index === index
          }
          title={`Vertex ${index + 1} of ${positions.length}`}
        />
      ))}
      {Array.from({ length: Math.max(edges, 0) }, (_, index) => {
        /** First end of the edge. */
        const a = positions[index];
        /** Second end of the edge. */
        const b = positions[(index + 1) % positions.length];
        return (
          <GeoMapHandle
            color={color}
            key={`midpoint-${index}`}
            onDrag={(p) => onDraft(insert(index + 1, p))}
            onDragEnd={(p) => commitResize(insert(index + 1, p))}
            position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]}
            title="Insert vertex"
            variant="midpoint"
          />
        );
      })}
    </>
  );
}
