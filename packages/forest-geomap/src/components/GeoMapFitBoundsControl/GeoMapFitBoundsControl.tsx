"use client";

import FitScreenIcon from "@mui/icons-material/FitScreen";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import { ReactNode } from "react";

import { GeoMapFitOptions } from "../../contexts/geoMapContext";
import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, {
  GeoMapControlPosition,
  getControlTooltipPlacement,
} from "../GeoMapControl";
import geoMapFitBoundsControlClasses, {
  geoMapFitBoundsControlName,
} from "./geoMapFitBoundsControlClasses";

/**
 * GeoMap Fit Bounds Control Props
 */
export interface GeoMapFitBoundsControlProps extends GeoMapFitOptions {
  /**
   * Where the control is placed.
   * @default "topleft"
   */
  position?: GeoMapControlPosition;
  /**
   * Icon of the button.
   * @default <FitScreenIcon />
   */
  icon?: ReactNode;
  /**
   * Accessible label of the button, also shown in its tooltip.
   * @default "Fit to view"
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
const GeoMapFitBoundsControlRoot = styled(Paper, {
  name: geoMapFitBoundsControlName,
  slot: "Root",
})(({ theme }) => ({
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
}));

/**
 * A button that fits the map's shapes and/or devices into view, with its label
 * in a tooltip. Call
 * `useGeoMap().fitFeatures()` to do the same from your own UI.
 */
export default function GeoMapFitBoundsControl(
  inProps: GeoMapFitBoundsControlProps
) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapFitBoundsControlProps = useThemeProps({
    props: inProps,
    name: geoMapFitBoundsControlName,
  });
  /** Shared map state. */
  const { fitFeatures } = useGeoMap();
  /** Fit options. */
  const { kinds, padding, maxZoom } = themedProps;
  /** Where the control is placed. */
  const position = themedProps.position ?? "topleft";
  /** Label of the button. */
  const label = themedProps["aria-label"] ?? "Fit to view";

  return (
    <GeoMapControl position={position}>
      <GeoMapFitBoundsControlRoot
        className={[
          geoMapFitBoundsControlClasses.root,
          themedProps.className ?? "",
        ].join(" ")}
        elevation={2}
        sx={themedProps.sx}
      >
        <Tooltip
          placement={getControlTooltipPlacement(position, "vertical")}
          title={label}
        >
          <IconButton
            aria-label={label}
            className={geoMapFitBoundsControlClasses.button}
            onClick={() => fitFeatures({ kinds, padding, maxZoom })}
          >
            {themedProps.icon ?? <FitScreenIcon />}
          </IconButton>
        </Tooltip>
      </GeoMapFitBoundsControlRoot>
    </GeoMapControl>
  );
}
