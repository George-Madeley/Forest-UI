"use client";

import { useThemeProps } from "@mui/material/styles";
import { latLng } from "leaflet";
import { useCallback, useMemo, useState } from "react";
import { Circle, Popup, Tooltip } from "react-leaflet";

import useGeoMapShape, {
  GeoMapShapeProps,
  useStableValue,
} from "../../hooks/useGeoMapShape";
import { GeoMapCircleShape, GeoMapPosition } from "../../utils/geoMap";
import GeoMapHandle from "../GeoMapHandle";

/**
 * GeoMap Circle Props
 */
export interface GeoMapCircleProps extends GeoMapShapeProps<GeoMapCircleShape> {
  /**
   * Centre of the circle as `[latitude, longitude]`.
   */
  center: GeoMapPosition;
  /**
   * Radius in metres.
   */
  radius: number;
}

/** Earth radius used by Leaflet's default CRS, in metres. */
const earthRadius = 6378137;

/**
 * Returns the point due east of a centre, where the radius handle sits.
 * @param center - Centre of the circle.
 * @param radius - Radius in metres.
 * @returns The position of the radius handle.
 */
function eastOf(center: GeoMapPosition, radius: number): GeoMapPosition {
  /** Longitude offset in degrees. */
  const dLng =
    (radius / (earthRadius * Math.cos((center[0] * Math.PI) / 180))) *
    (180 / Math.PI);
  return [center[0], center[1] + dLng];
}

/**
 * A circle with its radius in metres. With `editable`, drag the centre to move
 * it and the east handle to resize it. Render inside a `GeoMap`.
 */
export default function GeoMapCircle(inProps: GeoMapCircleProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapCircleProps = useThemeProps({
    props: inProps,
    name: "ForestGeoMapCircle",
  });
  /** Props, destructured for hook dependencies. */
  const { radius, editable, onChange, popup, tooltip, tooltipPermanent } =
    themedProps;
  /** Centre, stable while its value is unchanged. */
  const center = useStableValue(themedProps.center);
  /** The shape while a handle is being dragged. */
  const [draft, setDraft] = useState<GeoMapCircleShape | null>(null);

  /** Bounds of the committed circle. */
  const getBounds = useCallback(
    () => latLng(center).toBounds(radius * 2),
    [center, radius]
  );
  /** Shared shape behaviour. */
  const { color, pathOptions, eventHandlers } = useGeoMapShape(
    themedProps,
    getBounds
  );

  /** Centre to draw, following the draft. */
  const drawnCenter = useStableValue(draft?.center ?? center);
  /** Radius to draw, following the draft. */
  const drawnRadius = draft?.radius ?? radius;
  /** Leaflet centre. */
  const leafletCenter = useMemo(() => latLng(drawnCenter), [drawnCenter]);

  /**
   * Finishes an edit.
   * @param shape - The edited circle.
   */
  const commit = (shape: GeoMapCircleShape) => {
    setDraft(null);
    onChange?.(shape);
  };

  /**
   * Returns the circle with a new radius taken from a handle position.
   * @param handle - Position of the radius handle.
   * @returns The resized circle.
   */
  const resized = (handle: GeoMapPosition): GeoMapCircleShape => ({
    type: "circle",
    center,
    radius: latLng(center).distanceTo(handle),
  });

  /**
   * Returns the circle moved to a new centre.
   * @param position - The new centre.
   * @returns The moved circle.
   */
  const moved = (position: GeoMapPosition): GeoMapCircleShape => ({
    type: "circle",
    center: position,
    radius,
  });

  if (themedProps.hidden) return null;

  return (
    <>
      <Circle
        center={leafletCenter}
        eventHandlers={eventHandlers}
        pathOptions={pathOptions}
        radius={drawnRadius}
      >
        {popup !== undefined && <Popup>{popup}</Popup>}
        {tooltip !== undefined && (
          <Tooltip permanent={tooltipPermanent}>{tooltip}</Tooltip>
        )}
      </Circle>
      {editable && (
        <>
          <GeoMapHandle
            color={color}
            onDrag={(p) => setDraft(moved(p))}
            onDragEnd={(p) => commit(moved(p))}
            position={center}
            title="Move"
          />
          <GeoMapHandle
            color={color}
            onDrag={(p) => setDraft(resized(p))}
            onDragEnd={(p) => commit(resized(p))}
            position={eastOf(center, radius)}
            title="Resize"
          />
        </>
      )}
    </>
  );
}
