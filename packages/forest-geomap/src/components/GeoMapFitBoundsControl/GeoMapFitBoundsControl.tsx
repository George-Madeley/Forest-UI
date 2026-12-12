"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import FitScreenIcon from "@mui/icons-material/FitScreen";
import IconButton from "@mui/material/IconButton";
import Paper, { PaperProps } from "@mui/material/Paper";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import { ReactNode, Ref } from "react";

import { GeoMapFitOptions } from "../../contexts/geoMapContext";
import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, {
  GeoMapControlPosition,
  getControlTooltipPlacement,
} from "../GeoMapControl";
import geoMapFitBoundsControlClasses, {
  GeoMapFitBoundsControlClasses,
  geoMapFitBoundsControlName,
} from "./geoMapFitBoundsControlClasses";

/**
 * GeoMap Fit Bounds Control Props. Other props and the ref go to the root
 * `Paper`; `aria-label` labels the button.
 */
export interface GeoMapFitBoundsControlProps
  extends
    GeoMapFitOptions,
    Omit<
      PaperProps,
      "children" | "component" | "ref" | "aria-label" | "classes"
    > {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapFitBoundsControlClasses>;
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
  /**
   * Ref to the root element.
   */
  ref?: Ref<HTMLDivElement>;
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
  /** Props this component handles; `rootProps` go to the root. */
  const {
    kinds,
    padding,
    maxZoom,
    position = "topleft",
    icon,
    "aria-label": label = "Fit to view",
    className,
    classes: classesProp,
    sx,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapFitBoundsControlClasses, classesProp);

  return (
    <GeoMapControl position={position}>
      <GeoMapFitBoundsControlRoot
        elevation={2}
        {...rootProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
        sx={sx}
      >
        <Tooltip
          placement={getControlTooltipPlacement(position, "vertical")}
          title={label}
        >
          <IconButton
            aria-label={label}
            className={classes.button}
            onClick={() => fitFeatures({ kinds, padding, maxZoom })}
          >
            {icon ?? <FitScreenIcon />}
          </IconButton>
        </Tooltip>
      </GeoMapFitBoundsControlRoot>
    </GeoMapControl>
  );
}
