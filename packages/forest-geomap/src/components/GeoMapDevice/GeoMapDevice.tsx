"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import NavigationIcon from "@mui/icons-material/Navigation";
import { styled, useTheme, useThemeProps } from "@mui/material/styles";
import {
  divIcon,
  latLng,
  latLngBounds,
  LatLngExpression,
  PointTuple,
} from "leaflet";
import { ReactNode, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { Circle, Marker, Polyline, Popup, Tooltip } from "react-leaflet";

import useGeoMap from "../../hooks/useGeoMap";
import useGeoMapColor, { GeoMapColor } from "../../hooks/useGeoMapColor";
import geoMapDeviceClasses, {
  GeoMapDeviceClasses,
  geoMapDeviceName,
} from "./geoMapDeviceClasses";

/**
 * Marker styles of a `GeoMapDevice`.
 * - `"pin"`: a map pin with the icon in its head.
 * - `"puck"`: a filled circle, with a heading arrow when `heading` is set.
 * - `"none"`: only the icon, rotated by `heading`.
 */
export type GeoMapDeviceVariant = "pin" | "puck" | "none";

/**
 * GeoMap Device Props
 */
export interface GeoMapDeviceProps {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapDeviceClasses>;
  /**
   * Unique id of the device, used to focus it.
   */
  id: string;
  /**
   * Location of the device. When `null` or `undefined` (e.g. no GNSS fix),
   * nothing is drawn.
   */
  position?: LatLngExpression | null;
  /**
   * Marker style.
   * @default "puck" when `heading` is set, otherwise "pin"
   */
  variant?: GeoMapDeviceVariant;
  /**
   * Content of the marker, e.g. an MUI icon. Shown inside the pin or puck, or
   * as the whole marker for `"none"`.
   */
  icon?: ReactNode;
  /**
   * URL of an image to use as the icon. Ignored when `icon` is set.
   */
  iconUrl?: string;
  /**
   * Whether to recolour the `iconUrl` image with the device colour. Only its
   * shape is kept, so this suits single-colour SVGs and PNGs.
   * @default false
   */
  tintIcon?: boolean;
  /**
   * Colour of the marker, accuracy circle, and trail: a palette key or any CSS
   * colour.
   * @default "primary"
   */
  color?: GeoMapColor;
  /**
   * Colour of the icon: a palette key or any CSS colour. Defaults to a colour
   * that contrasts with `color` for `"pin"` and `"puck"`, and to `color` for
   * `"none"`.
   */
  iconColor?: GeoMapColor;
  /**
   * Width of the marker in pixels.
   * @default 32 for "pin" and "none", 24 for "puck"
   */
  size?: number;
  /**
   * Heading in degrees clockwise from north. Rotates the puck's arrow, or the
   * icon for `"none"`. Ignored by `"pin"`.
   */
  heading?: number;
  /**
   * Content of the popup shown when the marker is clicked.
   */
  popup?: ReactNode;
  /**
   * Content of the tooltip shown above the marker.
   */
  tooltip?: ReactNode;
  /**
   * Whether the tooltip is always shown, rather than only on hover.
   * @default false
   */
  tooltipPermanent?: boolean;
  /**
   * Accessible title of the marker.
   * @default the `tooltip` when it is text, otherwise the `id`
   */
  title?: string;
  /**
   * Radius of the position's accuracy circle in metres.
   */
  accuracy?: number;
  /**
   * Previous positions, oldest first, drawn as a line up to the marker.
   */
  trail?: LatLngExpression[];
  /**
   * Maximum number of `trail` points to draw. The most recent are kept.
   */
  trailLength?: number;
  /**
   * Minimum zoom level the map zooms to when the device is focused.
   * @default 16
   */
  focusZoom?: number;
  /**
   * Whether to focus the device when it first gets a position, e.g. when the
   * user's own device acquires a GNSS fix.
   * @default false
   */
  autoFocus?: boolean;
  /**
   * Hides the device without unmounting it.
   * @default false
   */
  hidden?: boolean;
  /**
   * Called when the marker is clicked.
   */
  onClick?: (id: string) => void;
}

/** Styling state passed to the styled slots. */
interface GeoMapDeviceOwnerState {
  /** Resolved marker style. */
  variant: GeoMapDeviceVariant;
  /** Resolved marker width. */
  size: number;
  /** Resolved marker colour. */
  color: string;
  /** Resolved icon colour. */
  iconColor: string;
  /** Heading in degrees. */
  heading?: number;
}

/** Pin outline in a 24×32 box, with its head centred at (12, 12). */
const pinPath =
  "M12 1C5.9 1 1 5.9 1 12c0 8.2 11 19 11 19s11-10.8 11-19C23 5.9 18.1 1 12 1z";
/** Pin height relative to its width. */
const pinAspect = 32 / 24;
/** Vertical position of the pin tip relative to its height. */
const pinTip = 31 / 32;

/** Root slot, rendered inside the Leaflet marker. */
const GeoMapDeviceRoot = styled("div", {
  name: geoMapDeviceName,
  slot: "Root",
})<{ ownerState: GeoMapDeviceOwnerState }>(({ theme, ownerState }) => {
  /** Resolved marker style, width, and colour. */
  const { variant, size, color } = ownerState;
  return {
    position: "relative",
    width: size,
    height: variant === "pin" ? size * pinAspect : size,
    color,
    "& svg.ForestGeoMapDevice-pinShape": {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      fill: color,
      stroke: (theme.vars ?? theme).palette.common.white,
      strokeWidth: 1.5,
      filter: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.4))",
    },
    ...(variant === "puck" && {
      borderRadius: "50%",
      backgroundColor: color,
      border: `2px solid ${(theme.vars ?? theme).palette.common.white}`,
      boxShadow: (theme.vars ?? theme).shadows[3],
      boxSizing: "border-box",
    }),
  };
});

/** Icon slot, holding the marker content. */
const GeoMapDeviceIcon = styled("div", {
  name: geoMapDeviceName,
  slot: "Icon",
})<{ ownerState: GeoMapDeviceOwnerState }>(({ ownerState }) => {
  /** Resolved marker style, width, heading, and icon colour. */
  const { variant, size, heading, iconColor } = ownerState;
  /** Diameter of the circle holding the icon in a pin's head. */
  const headSize = size * 0.6;
  return {
    position: "absolute",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: iconColor,
    "& > img, & > .ForestGeoMapDevice-tinted": {
      width: "100%",
      height: "100%",
      objectFit: "contain",
    },
    "& > .ForestGeoMapDevice-tinted": {
      backgroundColor: "currentColor",
    },
    ...(variant === "pin" && {
      left: "50%",
      top: (12 / 32) * size * pinAspect,
      width: headSize,
      height: headSize,
      transform: "translate(-50%, -50%)",
      borderRadius: "50%",
      fontSize: headSize,
      overflow: "hidden",
    }),
    ...(variant === "puck" && {
      inset: 0,
      fontSize: size * 0.65,
      transform: heading === undefined ? undefined : `rotate(${heading}deg)`,
    }),
    ...(variant === "none" && {
      inset: 0,
      fontSize: size,
      transform: heading === undefined ? undefined : `rotate(${heading}deg)`,
    }),
  };
});

/** Small dot shown when there is no icon. */
const GeoMapDeviceDot = styled("span")({
  width: "40%",
  height: "40%",
  borderRadius: "50%",
  backgroundColor: "currentColor",
});

/**
 * A device on the map, with an optional popup, tooltip, accuracy circle, and
 * trail. Clicking the focus control or calling `setFocus(id)` makes the map
 * follow it until the user drags the map. Render inside a `GeoMap`.
 */
export default function GeoMapDevice(inProps: GeoMapDeviceProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapDeviceProps = useThemeProps({
    props: inProps,
    name: geoMapDeviceName,
  });
  /** Props, destructured for hook dependencies. */
  const {
    id,
    position,
    icon,
    iconUrl,
    tintIcon,
    heading,
    popup,
    tooltip,
    tooltipPermanent,
    title,
    accuracy,
    trail,
    trailLength,
    hidden,
    onClick,
    autoFocus,
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapDeviceClasses, themedProps.classes);
  /** Accessible name of the marker, so it is never an unnamed button. */
  const name = title ?? (typeof tooltip === "string" ? tooltip : id);
  /** Shared map state. */
  const { map, focus, setFocus, registerFeature } = useGeoMap();
  /** Active MUI theme. */
  const theme = useTheme();
  /** Resolved marker colour. */
  const color = useGeoMapColor(themedProps.color ?? "primary");
  /** Resolved `iconColor` prop, used only when it is set. */
  const explicitIconColor = useGeoMapColor(themedProps.iconColor ?? "primary");
  /** Resolved marker style. */
  const variant: GeoMapDeviceVariant =
    themedProps.variant ?? (heading === undefined ? "pin" : "puck");
  /** Resolved marker width. */
  const size = themedProps.size ?? (variant === "puck" ? 24 : 32);
  /** Minimum zoom when focusing. */
  const focusZoom = themedProps.focusZoom ?? 16;
  /** Whether the map is following this device. */
  const focused = focus === id;

  /** Position as numbers, so it can be compared by value. */
  const coords = position == null ? null : latLng(position);
  /** Latitude, if known. */
  const lat = coords?.lat;
  /** Longitude, if known. */
  const lng = coords?.lng;
  /** Marker position, stable while the coordinates are unchanged. */
  const markerPosition = useMemo(
    () => (lat === undefined || lng === undefined ? null : latLng(lat, lng)),
    [lat, lng]
  );

  /** Element the icon content is portalled into. */
  const iconElement = useMemo(() => document.createElement("div"), []);
  /** Marker height in pixels. */
  const height = variant === "pin" ? size * pinAspect : size;
  /** Leaflet icon wrapping `iconElement`. */
  const leafletIcon = useMemo(() => {
    /** Offset from the anchor to the top of the marker. */
    const top: PointTuple =
      variant === "pin" ? [0, -height * pinTip] : [0, -size / 2];
    return divIcon({
      html: iconElement,
      className: "",
      iconSize: [size, height],
      iconAnchor:
        variant === "pin" ? [size / 2, height * pinTip] : [size / 2, size / 2],
      popupAnchor: top,
      tooltipAnchor: top,
    });
  }, [iconElement, variant, size, height]);

  /** Marker event handlers, stable so react-leaflet doesn't rebind them. */
  const eventHandlers = useMemo(
    () => ({
      /** Reports the click. */
      click: () => onClick?.(id),
    }),
    [onClick, id]
  );

  useEffect(
    () =>
      registerFeature({
        id: `device:${id}`,
        kind: "device",
        /**
         * Returns the device's position as bounds.
         * @returns The bounds, or `null` while hidden or without a position.
         */
        getBounds: () =>
          hidden || !markerPosition ? null : latLngBounds([markerPosition]),
      }),
    [registerFeature, id, hidden, markerPosition]
  );

  /** Whether the device had a position on the previous render. */
  const hadPosition = useRef(false);
  useEffect(() => {
    if (autoFocus && markerPosition && !hadPosition.current) setFocus(id);
    hadPosition.current = markerPosition !== null;
  }, [autoFocus, markerPosition, setFocus, id]);

  /** Whether the map has zoomed in on the device since it was focused. */
  const zoomedIn = useRef(false);
  useEffect(() => {
    if (!focused) zoomedIn.current = false;
  }, [focused]);

  useEffect(() => {
    if (!map || !focused || !markerPosition) return;
    if (zoomedIn.current) {
      map.panTo(markerPosition);
    } else {
      map.setView(markerPosition, Math.max(map.getZoom(), focusZoom));
      zoomedIn.current = true;
    }
  }, [map, focused, markerPosition, focusZoom]);

  useEffect(() => {
    if (!map || !focused) return;
    /** Stops following the device. */
    const release = () => setFocus(null);
    map.on("dragstart", release);
    return () => {
      map.off("dragstart", release);
    };
  }, [map, focused, setFocus]);

  /** Trail points to draw, ending at the current position. */
  const trailPositions = useMemo(() => {
    if (!trail?.length) return null;
    /** The most recent points. */
    const points = trailLength ? trail.slice(-trailLength) : trail;
    return markerPosition ? [...points, markerPosition] : points;
  }, [trail, trailLength, markerPosition]);

  /** Icon colour: explicit, the marker colour, or one contrasting with it. */
  let iconColor = explicitIconColor;
  if (themedProps.iconColor === undefined) {
    if (variant === "none") iconColor = color;
    else {
      try {
        iconColor = theme.palette.getContrastText(color);
      } catch {
        // getContrastText only parses hex, rgb(), hsl(), and color().
        iconColor = "#fff";
      }
    }
  }
  /** Styling state passed to the styled slots. */
  const ownerState: GeoMapDeviceOwnerState = {
    variant,
    size,
    color,
    iconColor,
    heading,
  };

  /** Icon content. */
  let content: ReactNode = icon;
  if (content === undefined && iconUrl) {
    content = tintIcon ? (
      <span
        className="ForestGeoMapDevice-tinted"
        style={{
          mask: `url("${iconUrl}") center / contain no-repeat`,
          WebkitMask: `url("${iconUrl}") center / contain no-repeat`,
        }}
      />
    ) : (
      <img alt="" draggable={false} src={iconUrl} />
    );
  }
  if (content === undefined) {
    content =
      variant === "puck" && heading !== undefined ? (
        <NavigationIcon fontSize="inherit" />
      ) : (
        <GeoMapDeviceDot />
      );
  }

  if (hidden || !markerPosition) return null;

  return (
    <>
      {trailPositions && (
        <Polyline
          interactive={false}
          pathOptions={{
            className: classes.trail,
            color,
            opacity: 0.6,
            weight: 3,
          }}
          positions={trailPositions}
        />
      )}
      {accuracy !== undefined && accuracy > 0 && (
        <Circle
          center={markerPosition}
          interactive={false}
          pathOptions={{
            className: classes.accuracy,
            color,
            dashArray: "4 4",
            fillOpacity: 0.1,
            weight: 1,
          }}
          radius={accuracy}
        />
      )}
      <Marker
        alt={name}
        eventHandlers={eventHandlers}
        icon={leafletIcon}
        position={markerPosition}
        title={name}
        zIndexOffset={focused ? 1000 : 0}
      >
        {popup !== undefined && <Popup>{popup}</Popup>}
        {tooltip !== undefined && (
          <Tooltip direction="top" permanent={tooltipPermanent}>
            {tooltip}
          </Tooltip>
        )}
      </Marker>
      {createPortal(
        <GeoMapDeviceRoot
          className={[
            classes.root,
            classes[variant],
            focused ? classes.focused : "",
          ].join(" ")}
          ownerState={ownerState}
        >
          {variant === "pin" && (
            <svg
              aria-hidden
              className="ForestGeoMapDevice-pinShape"
              viewBox="0 0 24 32"
            >
              <path d={pinPath} />
            </svg>
          )}
          <GeoMapDeviceIcon className={classes.icon} ownerState={ownerState}>
            {content}
          </GeoMapDeviceIcon>
        </GeoMapDeviceRoot>,
        iconElement
      )}
    </>
  );
}
