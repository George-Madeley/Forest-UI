"use client";

import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import GpsNotFixedIcon from "@mui/icons-material/GpsNotFixed";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { ReactNode } from "react";

import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, { GeoMapControlPosition } from "../GeoMapControl";
import geoMapFocusControlClasses, {
  geoMapFocusControlName,
} from "./geoMapFocusControlClasses";

/**
 * GeoMap Focus Control Props
 */
export interface GeoMapFocusControlProps {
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
  /** Shared map state. */
  const { focus, setFocus } = useGeoMap();
  /** Whether the device is followed. */
  const focused = focus === themedProps.deviceId;

  return (
    <GeoMapControl position={themedProps.position ?? "bottomleft"}>
      <GeoMapFocusControlRoot
        className={[
          geoMapFocusControlClasses.root,
          focused ? geoMapFocusControlClasses.focused : "",
          themedProps.className ?? "",
        ].join(" ")}
        elevation={2}
        sx={themedProps.sx}
      >
        <IconButton
          aria-label={themedProps["aria-label"] ?? "Follow device"}
          aria-pressed={focused}
          className={geoMapFocusControlClasses.button}
          color={focused ? "primary" : "default"}
          disabled={themedProps.disabled}
          onClick={() => setFocus(focused ? null : themedProps.deviceId)}
        >
          {focused
            ? (themedProps.focusedIcon ?? <GpsFixedIcon />)
            : (themedProps.unfocusedIcon ?? <GpsNotFixedIcon />)}
        </IconButton>
      </GeoMapFocusControlRoot>
    </GeoMapControl>
  );
}
