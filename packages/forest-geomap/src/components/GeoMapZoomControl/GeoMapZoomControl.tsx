"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Paper, { PaperProps } from "@mui/material/Paper";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import { ReactNode, Ref, useEffect, useState } from "react";

import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, {
  GeoMapControlOrientation,
  GeoMapControlPosition,
  getControlTooltipPlacement,
} from "../GeoMapControl";
import geoMapZoomControlClasses, {
  GeoMapZoomControlClasses,
  geoMapZoomControlName,
} from "./geoMapZoomControlClasses";

/**
 * GeoMap Zoom Control Props. Other props and the ref go to the root `Paper`.
 */
export interface GeoMapZoomControlProps extends Omit<
  PaperProps,
  "children" | "component" | "ref" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapZoomControlClasses>;
  /**
   * Where the control is placed.
   * @default "topleft"
   */
  position?: GeoMapControlPosition;
  /**
   * Layout direction of the buttons.
   * @default "vertical"
   */
  orientation?: GeoMapControlOrientation;
  /**
   * Label of the zoom in button.
   * @default "Zoom in"
   */
  zoomInLabel?: string;
  /**
   * Label of the zoom out button.
   * @default "Zoom out"
   */
  zoomOutLabel?: string;
  /**
   * Icon of the zoom in button.
   * @default <AddIcon />
   */
  zoomInIcon?: ReactNode;
  /**
   * Icon of the zoom out button.
   * @default <RemoveIcon />
   */
  zoomOutIcon?: ReactNode;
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
const GeoMapZoomControlRoot = styled(Paper, {
  name: geoMapZoomControlName,
  slot: "Root",
})<{ ownerState: { orientation: GeoMapControlOrientation } }>(
  ({ theme, ownerState }) => ({
    display: "flex",
    flexDirection: ownerState.orientation === "horizontal" ? "row" : "column",
    borderRadius: (theme.vars ?? theme).shape.borderRadius,
  })
);

/**
 * Zoom in and out buttons. Buttons are disabled at the map's zoom limits.
 */
export default function GeoMapZoomControl(inProps: GeoMapZoomControlProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapZoomControlProps = useThemeProps({
    props: inProps,
    name: geoMapZoomControlName,
  });
  /** Props this component handles; `rootProps` go to the root. */
  const {
    position = "topleft",
    orientation = "vertical",
    zoomInLabel = "Zoom in",
    zoomOutLabel = "Zoom out",
    zoomInIcon,
    zoomOutIcon,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapZoomControlClasses, classesProp);
  /** Shared map state. */
  const { map } = useGeoMap();
  /** Side the tooltips open on. */
  const placement = getControlTooltipPlacement(position, orientation);
  /** Current zoom and limits. */
  const [zoom, setZoom] = useState({ value: 0, min: 0, max: Infinity });

  useEffect(() => {
    if (!map) return;
    /** Reads the zoom level and limits. */
    const update = () =>
      setZoom({
        value: map.getZoom(),
        min: map.getMinZoom(),
        max: map.getMaxZoom(),
      });
    update();
    map.on("zoomend zoomlevelschange", update);
    return () => {
      map.off("zoomend zoomlevelschange", update);
    };
  }, [map]);

  return (
    <GeoMapControl position={position}>
      <GeoMapZoomControlRoot
        elevation={2}
        {...rootProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
        ownerState={{ orientation }}
        sx={sx}
      >
        <Tooltip placement={placement} title={zoomInLabel}>
          <span>
            <IconButton
              aria-label={zoomInLabel}
              className={classes.button}
              disabled={!map || zoom.value >= zoom.max}
              onClick={() => map?.zoomIn()}
            >
              {zoomInIcon ?? <AddIcon />}
            </IconButton>
          </span>
        </Tooltip>
        <Divider
          flexItem
          orientation={orientation === "horizontal" ? "vertical" : "horizontal"}
        />
        <Tooltip placement={placement} title={zoomOutLabel}>
          <span>
            <IconButton
              aria-label={zoomOutLabel}
              className={classes.button}
              disabled={!map || zoom.value <= zoom.min}
              onClick={() => map?.zoomOut()}
            >
              {zoomOutIcon ?? <RemoveIcon />}
            </IconButton>
          </span>
        </Tooltip>
      </GeoMapZoomControlRoot>
    </GeoMapControl>
  );
}
