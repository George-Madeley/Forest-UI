"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import {
  alpha,
  styled,
  SxProps,
  Theme,
  useThemeProps,
} from "@mui/material/styles";
import { HTMLAttributes, Ref, useEffect, useState } from "react";

import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, { GeoMapControlPosition } from "../GeoMapControl";
import geoMapScaleControlClasses, {
  GeoMapScaleControlClasses,
  geoMapScaleControlName,
} from "./geoMapScaleControlClasses";

/**
 * Units shown by the scale.
 */
export type GeoMapScaleUnit = "metric" | "imperial" | "both";

/**
 * GeoMap Scale Control Props. Other props and the ref go to the root element.
 */
export interface GeoMapScaleControlProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapScaleControlClasses>;
  /**
   * Where the control is placed.
   * @default "bottomleft"
   */
  position?: GeoMapControlPosition;
  /**
   * Units to show.
   * @default "metric"
   */
  unit?: GeoMapScaleUnit;
  /**
   * Longest a bar can be, in pixels.
   * @default 100
   */
  maxWidth?: number;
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

/** A scale bar's label and length. */
interface ScaleBar {
  /** Distance the bar represents. */
  label: string;
  /** Length in pixels. */
  width: number;
}

/**
 * Rounds a distance down to 1, 2, 3, or 5 times a power of ten.
 * @param value - The distance.
 * @returns The rounded distance.
 */
function roundDistance(value: number): number {
  /** Power of ten at or below the value. */
  const pow10 = 10 ** Math.floor(Math.log10(value));
  /** Leading digits. */
  const leading = value / pow10;
  /** Rounded leading digits. */
  const rounded =
    leading >= 10
      ? 10
      : leading >= 5
        ? 5
        : leading >= 3
          ? 3
          : leading >= 2
            ? 2
            : 1;
  return pow10 * rounded;
}

/**
 * Builds a scale bar.
 * @param maxDistance - Distance covered by `maxWidth`, in the small unit.
 * @param maxWidth - Longest the bar can be, in pixels.
 * @param small - Small unit and how many make one large unit.
 * @param small.name - Name of the small unit.
 * @param small.perLarge - Small units in one large unit.
 * @param large - Name of the large unit.
 * @returns The bar.
 */
function scaleBar(
  maxDistance: number,
  maxWidth: number,
  small: { name: string; perLarge: number },
  large: string
): ScaleBar {
  if (maxDistance >= small.perLarge) {
    /** Distance in the large unit. */
    const distance = roundDistance(maxDistance / small.perLarge);
    return {
      label: `${distance} ${large}`,
      width: (maxWidth * distance * small.perLarge) / maxDistance,
    };
  }
  /** Distance in the small unit. */
  const distance = roundDistance(maxDistance);
  return {
    label: `${distance} ${small.name}`,
    width: (maxWidth * distance) / maxDistance,
  };
}

/** Root slot. */
const GeoMapScaleControlRoot = styled("div", {
  name: geoMapScaleControlName,
  slot: "Root",
})({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: 2,
  pointerEvents: "none",
});

/** Bar slot. */
const GeoMapScaleControlBar = styled("div", {
  name: geoMapScaleControlName,
  slot: "Bar",
})(({ theme }) => ({
  boxSizing: "border-box",
  border: `2px solid ${(theme.vars ?? theme).palette.text.primary}`,
  borderTop: "none",
  padding: "0 4px",
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.paperChannel} / 0.7)`
    : alpha(theme.palette.background.paper, 0.7),
  color: (theme.vars ?? theme).palette.text.primary,
  ...theme.typography.caption,
  lineHeight: 1.4,
  whiteSpace: "nowrap",
  "& + &": {
    borderTop: `2px solid ${(theme.vars ?? theme).palette.text.primary}`,
    borderBottom: "none",
    marginTop: -2,
  },
}));

/**
 * A scale bar in metric and/or imperial units, measured at the centre of the
 * map.
 */
export default function GeoMapScaleControl(inProps: GeoMapScaleControlProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapScaleControlProps = useThemeProps({
    props: inProps,
    name: geoMapScaleControlName,
  });
  /** Props this component handles; `rootProps` go to the root. */
  const {
    position = "bottomleft",
    unit = "metric",
    maxWidth = 100,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapScaleControlClasses, classesProp);
  /** Shared map state. */
  const { map } = useGeoMap();
  /** Bars to draw. */
  const [bars, setBars] = useState<ScaleBar[]>([]);

  useEffect(() => {
    if (!map) return;
    /** Bars last shown, to skip identical updates. */
    let last: ScaleBar[] | null = null;
    /** Measures the map and rebuilds the bars. */
    const update = () => {
      /** Vertical centre of the map. */
      const y = map.getSize().y / 2;
      /** Metres covered by `maxWidth` pixels. */
      const metres = map.distance(
        map.containerPointToLatLng([0, y]),
        map.containerPointToLatLng([maxWidth, y])
      );
      /** Bars for the chosen units. */
      const next: ScaleBar[] = [];
      if (unit !== "imperial")
        next.push(
          scaleBar(metres, maxWidth, { name: "m", perLarge: 1000 }, "km")
        );
      if (unit !== "metric")
        next.push(
          scaleBar(
            metres * 3.2808399,
            maxWidth,
            { name: "ft", perLarge: 5280 },
            "mi"
          )
        );
      if (
        last?.length === next.length &&
        last.every(
          (bar, i) => bar.label === next[i].label && bar.width === next[i].width
        )
      )
        return;
      last = next;
      setBars(next);
    };
    update();
    // As Leaflet's scale control does, rather than on every frame of a pan.
    map.on("zoomend moveend resize", update);
    return () => {
      map.off("zoomend moveend resize", update);
    };
  }, [map, maxWidth, unit]);

  return (
    <GeoMapControl position={position}>
      <GeoMapScaleControlRoot
        {...rootProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
        sx={sx}
      >
        {bars.map((bar) => (
          <GeoMapScaleControlBar
            className={classes.bar}
            key={bar.label.split(" ")[1]}
            style={{ width: bar.width }}
          >
            {bar.label}
          </GeoMapScaleControlBar>
        ))}
      </GeoMapScaleControlRoot>
    </GeoMapControl>
  );
}
