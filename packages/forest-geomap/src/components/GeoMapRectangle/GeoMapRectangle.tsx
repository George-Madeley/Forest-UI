"use client";

import { useThemeProps } from "@mui/material/styles";
import { latLngBounds } from "leaflet";
import { useCallback, useMemo, useState } from "react";
import { Popup, Rectangle, Tooltip } from "react-leaflet";

import useGeoMapShape, {
  GeoMapShapeProps,
  useStableValue,
} from "../../hooks/useGeoMapShape";
import { GeoMapPosition, GeoMapRectangleShape } from "../../utils/geoMap";
import GeoMapHandle from "../GeoMapHandle";

/**
 * GeoMap Rectangle Props
 */
export interface GeoMapRectangleProps extends GeoMapShapeProps<GeoMapRectangleShape> {
  /**
   * Two opposite corners as `[latitude, longitude]` pairs.
   */
  bounds: [GeoMapPosition, GeoMapPosition];
}

/**
 * Returns the rectangle spanned by two opposite corners.
 * @param a - One corner.
 * @param b - The opposite corner.
 * @returns The rectangle, with its south-west corner first.
 */
function spanned(a: GeoMapPosition, b: GeoMapPosition): GeoMapRectangleShape {
  return {
    type: "rectangle",
    bounds: [
      [Math.min(a[0], b[0]), Math.min(a[1], b[1])],
      [Math.max(a[0], b[0]), Math.max(a[1], b[1])],
    ],
  };
}

/**
 * A rectangle aligned to lines of latitude and longitude. With `editable`,
 * drag a corner to resize it. Render inside a `GeoMap`.
 */
export default function GeoMapRectangle(inProps: GeoMapRectangleProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapRectangleProps = useThemeProps({
    props: inProps,
    name: "ForestGeoMapRectangle",
  });
  /** Props, destructured for hook dependencies. */
  const { editable, onChange, popup, tooltip, tooltipPermanent } = themedProps;
  /** Corners, normalised and stable while their values are unchanged. */
  const bounds = useStableValue(
    spanned(themedProps.bounds[0], themedProps.bounds[1]).bounds
  );
  /** The rectangle while a corner is being dragged. */
  const [draft, setDraft] = useState<GeoMapRectangleShape | null>(null);

  /** Bounds of the committed rectangle. */
  const getBounds = useCallback(() => latLngBounds(bounds), [bounds]);
  /** Shared shape behaviour. */
  const { color, pathOptions, eventHandlers } = useGeoMapShape(
    themedProps,
    getBounds
  );

  /** Corners to draw, following the draft. */
  const drawn = useStableValue(draft?.bounds ?? bounds);
  /** Leaflet bounds. */
  const leafletBounds = useMemo(() => latLngBounds(drawn), [drawn]);

  /** Edges of the committed rectangle. */
  const [[south, west], [north, east]] = bounds;
  /** Corners in order: south-west, south-east, north-east, north-west. */
  const corners: GeoMapPosition[] = [
    [south, west],
    [south, east],
    [north, east],
    [north, west],
  ];

  if (themedProps.hidden) return null;

  return (
    <>
      <Rectangle
        bounds={leafletBounds}
        eventHandlers={eventHandlers}
        pathOptions={pathOptions}
      >
        {popup !== undefined && <Popup>{popup}</Popup>}
        {tooltip !== undefined && (
          <Tooltip permanent={tooltipPermanent}>{tooltip}</Tooltip>
        )}
      </Rectangle>
      {editable &&
        corners.map((corner, index) => {
          /** The corner diagonally opposite. */
          const opposite = corners[(index + 2) % 4];
          return (
            <GeoMapHandle
              color={color}
              key={index}
              onDrag={(p) => setDraft(spanned(p, opposite))}
              onDragEnd={(p) => {
                setDraft(null);
                onChange?.(spanned(p, opposite));
              }}
              position={corner}
              title="Resize"
            />
          );
        })}
    </>
  );
}
