"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import LinearProgress, {
  LinearProgressProps,
} from "@mui/material/LinearProgress";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { GridLayer, Layer } from "leaflet";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import useGeoMap from "../../hooks/useGeoMap";
import geoMapLoadingIndicatorClasses, {
  GeoMapLoadingIndicatorClasses,
  geoMapLoadingIndicatorName,
} from "./geoMapLoadingIndicatorClasses";

/**
 * GeoMap Loading Indicator Props
 */
export interface GeoMapLoadingIndicatorProps {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapLoadingIndicatorClasses>;
  /**
   * Edge of the map to show the bar along, or `"none"` to render it in place.
   * @default "top"
   */
  position?: "top" | "bottom" | "none";
  /**
   * Colour of the bar.
   * @default "primary"
   */
  color?: LinearProgressProps["color"];
  /**
   * Accessible name of the progress bar.
   * @default "Loading map tiles"
   */
  "aria-label"?: string;
  /**
   * Class name applied to the root element.
   */
  className?: string;
  /**
   * System prop for styling the root element.
   */
  sx?: SxProps<Theme>;
}

/** Root slot. */
const GeoMapLoadingIndicatorRoot = styled(LinearProgress, {
  name: geoMapLoadingIndicatorName,
  slot: "Root",
})<{ ownerState: GeoMapLoadingIndicatorProps }>(({ ownerState }) =>
  ownerState.position === "none"
    ? {}
    : {
        position: "absolute",
        left: 0,
        right: 0,
        // Above Leaflet's panes and controls.
        zIndex: 1001,
        ...(ownerState.position === "bottom" ? { bottom: 0 } : { top: 0 }),
      }
);

/**
 * An indeterminate progress bar shown while any visible layer is loading
 * tiles.
 */
export default function GeoMapLoadingIndicator(
  inProps: GeoMapLoadingIndicatorProps
) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapLoadingIndicatorProps = useThemeProps({
    props: inProps,
    name: geoMapLoadingIndicatorName,
  });
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(
    geoMapLoadingIndicatorClasses,
    themedProps.classes
  );
  /** Shared map state. */
  const { map, layers } = useGeoMap();
  /** Whether any layer is loading. */
  const [loading, setLoading] = useState(false);
  /** Position with its default applied. */
  const position = themedProps.position ?? "top";

  useEffect(() => {
    /** Layers currently loading tiles. */
    const pending = new Set<Layer>(
      layers
        .map((l) => l.layer)
        .filter(
          (l) => l instanceof GridLayer && map?.hasLayer(l) && l.isLoading()
        )
    );
    // Layers may already be loading when they are registered.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(pending.size > 0);
    /** Unsubscribe functions. */
    const unsubscribers = layers.map(({ layer }) => {
      /** Marks the layer as loading. */
      const start = () => {
        pending.add(layer);
        setLoading(true);
      };
      /** Marks the layer as done. */
      const end = () => {
        pending.delete(layer);
        setLoading(pending.size > 0);
      };
      layer.on("loading", start);
      layer.on("load remove", end);
      return () => {
        layer.off("loading", start);
        layer.off("load remove", end);
      };
    });
    return () => unsubscribers.forEach((unsubscribe) => unsubscribe());
  }, [map, layers]);

  if (!loading) return null;

  /** The progress bar. */
  const bar = (
    <GeoMapLoadingIndicatorRoot
      aria-label={themedProps["aria-label"] ?? "Loading map tiles"}
      className={[
        classes.root,
        position === "top" ? classes.positionTop : "",
        position === "bottom" ? classes.positionBottom : "",
        themedProps.className ?? "",
      ].join(" ")}
      color={themedProps.color ?? "primary"}
      ownerState={{ ...themedProps, position }}
      sx={themedProps.sx}
    />
  );

  if (position === "none") return bar;
  return map ? createPortal(bar, map.getContainer()) : null;
}
