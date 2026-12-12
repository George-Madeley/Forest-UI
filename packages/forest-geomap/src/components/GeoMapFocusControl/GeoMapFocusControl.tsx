"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import GpsNotFixedIcon from "@mui/icons-material/GpsNotFixed";
import IconButton from "@mui/material/IconButton";
import Paper, { PaperProps } from "@mui/material/Paper";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { ReactNode, Ref } from "react";

import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, { GeoMapControlPosition } from "../GeoMapControl";
import geoMapFocusControlClasses, {
  GeoMapFocusControlClasses,
  geoMapFocusControlName,
} from "./geoMapFocusControlClasses";

/**
 * GeoMap Focus Control Props. Other props and the ref go to the root `Paper`;
 * `aria-label` labels the button.
 */
export interface GeoMapFocusControlProps extends Omit<
  PaperProps,
  "children" | "component" | "ref" | "aria-label" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapFocusControlClasses>;
  /**
   * Id of the `GeoMapDevice` to follow.
   */
  deviceId: string;
  /**
   * Where the control is placed.
   * @default "bottomleft"
   */
  position?: GeoMapControlPosition;
  /**
   * Icon shown while the device is followed.
   * @default <GpsFixedIcon />
   */
  focusedIcon?: ReactNode;
  /**
   * Icon shown while the device is not followed.
   * @default <GpsNotFixedIcon />
   */
  unfocusedIcon?: ReactNode;
  /**
   * Accessible label of the button.
   * @default "Follow device"
   */
  "aria-label"?: string;
  /**
   * Disables the button, e.g. while the device has no position.
   * @default false
   */
  disabled?: boolean;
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
const GeoMapFocusControlRoot = styled(Paper, {
  name: geoMapFocusControlName,
  slot: "Root",
})(({ theme }) => ({
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
}));

/**
 * A button that makes the map follow a device, or stops following it. Dragging
 * the map also stops following.
 */
export default function GeoMapFocusControl(inProps: GeoMapFocusControlProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapFocusControlProps = useThemeProps({
    props: inProps,
    name: geoMapFocusControlName,
  });
  /** Props this component handles; `rootProps` go to the root. */
  const {
    deviceId,
    position = "bottomleft",
    focusedIcon,
    unfocusedIcon,
    "aria-label": ariaLabel = "Follow device",
    disabled,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapFocusControlClasses, classesProp);
  /** Shared map state. */
  const { focus, setFocus } = useGeoMap();
  /** Whether the device is followed. */
  const focused = focus === deviceId;

  return (
    <GeoMapControl position={position}>
      <GeoMapFocusControlRoot
        elevation={2}
        {...rootProps}
        className={[classes.root, focused && classes.focused, className]
          .filter(Boolean)
          .join(" ")}
        sx={sx}
      >
        <IconButton
          aria-label={ariaLabel}
          aria-pressed={focused}
          className={classes.button}
          color={focused ? "primary" : "default"}
          disabled={disabled}
          onClick={() => setFocus(focused ? null : deviceId)}
        >
          {focused
            ? (focusedIcon ?? <GpsFixedIcon />)
            : (unfocusedIcon ?? <GpsNotFixedIcon />)}
        </IconButton>
      </GeoMapFocusControlRoot>
    </GeoMapControl>
  );
}
