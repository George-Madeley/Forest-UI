"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import {
  CoordinateFormat,
  format as formatCoordinate,
  serialize,
} from "@forest/ui/utils/coordinates";
import Paper, { PaperProps } from "@mui/material/Paper";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { LeafletMouseEvent } from "leaflet";
import { ReactNode, Ref, useEffect, useState } from "react";

import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, { GeoMapControlPosition } from "../GeoMapControl";
import geoMapCoordinatesClasses, {
  GeoMapCoordinatesClasses,
  geoMapCoordinatesName,
} from "./geoMapCoordinatesClasses";

/**
 * GeoMap Coordinates Props. Other props and the ref go to the root `Paper`.
 */
export interface GeoMapCoordinatesProps extends Omit<
  PaperProps,
  "children" | "component" | "ref" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapCoordinatesClasses>;
  /**
   * Where the readout is placed. `"none"` renders it in place, e.g. below the
   * map.
   * @default "bottomleft"
   */
  position?: GeoMapControlPosition;
  /**
   * Which position to show: the centre of the map, or the mouse pointer
   * (falling back to the centre when the pointer leaves the map).
   * @default "center"
   */
  source?: "center" | "cursor";
  /**
   * Coordinate format.
   * @default "decimal"
   */
  format?: CoordinateFormat;
  /**
   * Decimal places for `"decimal"` and `"DDM"`.
   * @default 4
   */
  decimalPlaces?: number;
  /**
   * Whether to show the zoom level.
   * @default true
   */
  showZoom?: boolean;
  /**
   * Label before the zoom level.
   * @default "Zoom"
   */
  zoomLabel?: string;
  /**
   * Formats the position instead of `format`, e.g. as MGRS. Longitudes
   * outside -180 to 180 are wrapped into it first; others are passed as they
   * are.
   */
  formatter?: (lat: number, lng: number) => ReactNode;
  /**
   * Class name applied to the root element.
   */
  className?: string;
  /**
   * System prop for styling the root element.
   */
  sx?: SxProps<Theme>;
  /**
   * Ref to the root element.
   */
  ref?: Ref<HTMLDivElement>;
}

/** Root slot. */
const GeoMapCoordinatesRoot = styled(Paper, {
  name: geoMapCoordinatesName,
  slot: "Root",
})(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1.5),
  padding: theme.spacing(0.5, 1),
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
  ...theme.typography.caption,
  fontVariantNumeric: "tabular-nums",
  whiteSpace: "nowrap",
}));

/**
 * Shows the coordinates of the map's centre or the mouse pointer, and the zoom
 * level.
 */
export default function GeoMapCoordinates(inProps: GeoMapCoordinatesProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapCoordinatesProps = useThemeProps({
    props: inProps,
    name: geoMapCoordinatesName,
  });
  /** Props this component handles; `rootProps` go to the root. */
  const {
    position = "bottomleft",
    source = "center",
    format: coordinateFormat = "decimal",
    decimalPlaces = 4,
    showZoom = true,
    zoomLabel = "Zoom",
    formatter,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapCoordinatesClasses, classesProp);
  /** Shared map state. */
  const { map } = useGeoMap();
  /** Shown position and zoom level. */
  const [view, setView] = useState<{
    lat: number;
    lng: number;
    zoom: number;
  } | null>(null);

  useEffect(() => {
    if (!map) return;
    /** Whether the pointer is over the map. */
    let pointer: { lat: number; lng: number } | null = null;
    /** Position last shown, to skip identical updates. */
    let last: { lat: number; lng: number; zoom: number } | null = null;
    /** Pending animation frame, so updates happen at most once per frame. */
    let frame: number | null = null;
    /** Shows the pointer or the centre. */
    const show = () => {
      frame = null;
      /** The map's centre. */
      const center = map.getCenter();
      /** The position to show. */
      const shown = pointer ?? { lat: center.lat, lng: center.lng };
      /** The zoom level. */
      const zoom = map.getZoom();
      if (
        last?.lat === shown.lat &&
        last.lng === shown.lng &&
        last.zoom === zoom
      )
        return;
      last = { ...shown, zoom };
      setView(last);
    };
    /** Schedules an update for the next frame. */
    const update = () => {
      frame ??= requestAnimationFrame(show);
    };
    /**
     * Follows the pointer.
     * @param event - The mouse event.
     */
    const onMouseMove = (event: LeafletMouseEvent) => {
      pointer = { lat: event.latlng.lat, lng: event.latlng.lng };
      update();
    };
    /** Returns to the centre when the pointer leaves. */
    const onMouseOut = () => {
      pointer = null;
      update();
    };
    show();
    map.on("move zoomend", update);
    if (source === "cursor") {
      map.on("mousemove", onMouseMove);
      map.on("mouseout", onMouseOut);
    }
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      map.off("move zoomend", update);
      map.off("mousemove", onMouseMove);
      map.off("mouseout", onMouseOut);
    };
  }, [map, source]);

  /** The longitude, wrapped into -180 to 180 only if it is outside it. */
  const lng = !view
    ? 0
    : view.lng < -180 || view.lng > 180
      ? ((((view.lng + 180) % 360) + 360) % 360) - 180
      : view.lng;

  return (
    <GeoMapControl position={position}>
      <GeoMapCoordinatesRoot
        elevation={2}
        {...rootProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
        sx={sx}
      >
        {view && (
          <>
            <span className={classes.position}>
              {formatter
                ? formatter(view.lat, lng)
                : `${serialize(
                    formatCoordinate(view.lat, "lat", coordinateFormat),
                    decimalPlaces
                  )}, ${serialize(
                    formatCoordinate(lng, "lng", coordinateFormat),
                    decimalPlaces
                  )}`}
            </span>
            {showZoom && (
              <span className={classes.zoom}>
                {zoomLabel} {Math.round(view.zoom)}
              </span>
            )}
          </>
        )}
      </GeoMapCoordinatesRoot>
    </GeoMapControl>
  );
}
