"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import {
  alpha,
  styled,
  SxProps,
  Theme,
  useThemeProps,
} from "@mui/material/styles";
import {
  latLng,
  type LatLngBoundsExpression,
  type LatLngExpression,
  type MapOptions,
} from "leaflet";
import {
  FocusEvent,
  forwardRef,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { MapContainer } from "react-leaflet";

import geoMapContext from "../../contexts/geoMapContext";
import useGeoMap from "../../hooks/useGeoMap";
import GeoMapProvider from "../../providers/GeoMapProvider";
import geoMapClasses, { GeoMapClasses, geoMapName } from "./geoMapClasses";

/**
 * GeoMap Props
 */
export interface GeoMapProps {
  /**
   * Classes added to the map's slots, next to their utility classes. Drawing
   * and handle classes are set by `GeoMapDraw` and `GeoMapHandle`, whose own
   * `classes` props take them.
   */
  classes?: Partial<Pick<GeoMapClasses, "root" | "map" | "focused">>;
  /**
   * Centre of the map. When it changes, the map moves there and keeps the
   * user's zoom; the user can still pan away. Compared by value, so a new
   * array with the same coordinates doesn't move the map.
   * @default [0, 0]
   */
  center?: LatLngExpression;
  /**
   * Zoom level of the map. When it changes, the map zooms to it.
   * @default 2
   */
  zoom?: number;
  /**
   * Minimum zoom level of the map.
   * @default 2
   */
  minZoom?: number;
  /**
   * Maximum zoom level of the map.
   * @default 18
   */
  maxZoom?: number;
  /**
   * Bounds the user can't pan outside of. `false` removes the limit.
   * @default [[-89.999, -179.999], [89.999, 179.999]]
   */
  maxBounds?: LatLngBoundsExpression | false;
  /**
   * Scroll-wheel zooming. With `"focus"`, the map only zooms on scroll once
   * it has been clicked or tabbed into, so the page can scroll past it. Can
   * be changed after the map is created.
   * @default true
   */
  scrollWheelZoom?: boolean | "focus";
  /**
   * Whether to show Leaflet's own zoom buttons. Prefer `GeoMapZoomControl`,
   * which follows the MUI theme.
   * @default false
   */
  zoomControl?: boolean;
  /**
   * Prefix of the attribution control. `false` removes it.
   * @default '<a href="https://leafletjs.com">Leaflet</a>'
   */
  attributionPrefix?: string | false;
  /**
   * Further Leaflet map options, only read when the map is created.
   */
  mapOptions?: Omit<
    MapOptions,
    "center" | "zoom" | "minZoom" | "maxZoom" | "maxBounds" | "scrollWheelZoom"
  >;
  /**
   * Layers, devices, shapes, and controls to render inside the map.
   */
  children?: ReactNode;
  /**
   * Class name applied to the root element.
   */
  className?: string;
  /**
   * System prop for styling the root element.
   */
  sx?: SxProps<Theme>;
}

/** Keeps the map off the poles and the antimeridian, where tiles wrap. */
const defaultMaxBounds: LatLngBoundsExpression = [
  [-89.999, -179.999],
  [89.999, 179.999],
];

/** Styling state passed to the styled slots. */
interface GeoMapOwnerState extends GeoMapProps {
  /** Whether the map currently has focus. */
  focused: boolean;
}

/** Root slot. Themes Leaflet's own controls, popups, and tooltips. */
const GeoMapRoot = styled("div", {
  name: geoMapName,
  slot: "Root",
})<{ ownerState: GeoMapOwnerState }>(({ theme }) => {
  /** Palette, as CSS variables when the theme provides them. */
  const palette = (theme.vars ?? theme).palette;
  /** Dark-mode Paper elevation overlay. */
  const paperOverlay = theme.vars?.overlays?.[4];
  return {
    position: "relative",
    width: "100%",
    height: 400,
    borderRadius: (theme.vars ?? theme).shape.borderRadius,
    overflow: "hidden",
    [`&.${geoMapClasses.focused}`]: {
      outline: `2px solid ${palette.primary.main}`,
      outlineOffset: -2,
    },
    "& .leaflet-container": {
      width: "100%",
      height: "100%",
      backgroundColor: palette.background.default,
      fontFamily: theme.typography.fontFamily,
      fontSize: theme.typography.body2.fontSize,
      outline: "none",
    },
    [`& .leaflet-container.${geoMapClasses.drawing}`]: {
      cursor: "crosshair",
    },
    [`& .${geoMapClasses.handle}`]: {
      width: "100%",
      height: "100%",
      boxSizing: "border-box",
      borderRadius: "50%",
      border: "2px solid currentColor",
      backgroundColor: palette.background.paper,
      boxShadow: (theme.vars ?? theme).shadows[1],
      cursor: "move",
    },
    [`& .${geoMapClasses.handleMidpoint}`]: {
      opacity: 0.7,
    },
    [`& .${geoMapClasses.handleSelected}`]: {
      backgroundColor: "currentColor",
    },
    "& .leaflet-top.leaflet-center, & .leaflet-bottom.leaflet-center": {
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    "& .leaflet-center .leaflet-control": {
      float: "none",
      clear: "none",
    },
    "& .leaflet-middle": {
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      zIndex: 1000,
      pointerEvents: "none",
    },
    "& .leaflet-middle .leaflet-control + .leaflet-control": {
      marginTop: 10,
    },
    "& .leaflet-div-icon": {
      background: "transparent",
      border: "none",
    },
    "& .leaflet-bar": {
      border: "none",
      boxShadow: (theme.vars ?? theme).shadows[2],
      borderRadius: (theme.vars ?? theme).shape.borderRadius,
      overflow: "hidden",
    },
    "& .leaflet-bar a": {
      backgroundColor: palette.background.paper,
      backgroundImage: paperOverlay,
      color: palette.text.primary,
      borderBottomColor: palette.divider,
      "&:hover": {
        backgroundColor: palette.background.paper,
        backgroundImage: `linear-gradient(${palette.action.hover}, ${palette.action.hover})`,
      },
      "&.leaflet-disabled": {
        color: palette.text.disabled,
      },
    },
    "& .leaflet-control-attribution": {
      backgroundColor: theme.vars
        ? `rgba(${theme.vars.palette.background.paperChannel} / 0.8)`
        : alpha(theme.palette.background.paper, 0.8),
      color: palette.text.secondary,
      "& a": {
        color: palette.primary.main,
      },
    },
    "& .leaflet-popup-content-wrapper, & .leaflet-popup-tip": {
      backgroundColor: palette.background.paper,
      backgroundImage: paperOverlay,
      color: palette.text.primary,
      boxShadow: (theme.vars ?? theme).shadows[4],
    },
    "& .leaflet-popup-content": {
      fontSize: theme.typography.body2.fontSize,
    },
    "& .leaflet-container a.leaflet-popup-close-button": {
      color: palette.text.secondary,
    },
    "& .leaflet-tooltip": {
      backgroundColor: palette.background.paper,
      color: palette.text.primary,
      borderColor: palette.divider,
      boxShadow: (theme.vars ?? theme).shadows[1],
    },
  };
});

/** `GeoMap` body; expects a `GeoMapProvider` above it. */
const GeoMapInner = forwardRef<HTMLDivElement, GeoMapProps>(
  function GeoMapInner(inProps, ref) {
    /** Props merged with theme default props for `ForestGeoMap`. */
    const props = useThemeProps({ props: inProps, name: geoMapName });
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(geoMapClasses, props.classes);
    /** Shared map state. */
    const { map, setMap } = useGeoMap();
    /** Root element, observed for size changes. */
    const rootRef = useRef<HTMLDivElement | null>(null);
    /** Whether focus is inside the map. */
    const [focused, setFocused] = useState(false);

    /** Scroll-wheel zoom mode with its default applied. */
    const scrollWheelZoom = props.scrollWheelZoom ?? true;
    /** Attribution prefix with its default applied. */
    const attributionPrefix =
      props.attributionPrefix ??
      '<a href="https://leafletjs.com" target="_blank">Leaflet</a>';

    /** The `center` prop as a LatLng, compared by its coordinates. */
    const center = latLng(props.center ?? [0, 0]);
    /** The `zoom` prop with its default applied. */
    const zoom = props.zoom ?? 2;
    /** The view last set from the props, starting with the one the map was created with. */
    const view = useRef<{ lat: number; lng: number; zoom: number } | null>(
      null
    );

    // MapContainer only reads `center` and `zoom` when the map is created.
    useEffect(() => {
      if (!map) return;
      /** The view the props ask for. */
      const next = { lat: center.lat, lng: center.lng, zoom };
      /** The view set before this change. */
      const previous = view.current;
      view.current = next;
      if (!previous) return;
      /** Whether the zoom prop changed, rather than only the centre. */
      const zoomChanged = previous.zoom !== zoom;
      if (
        !zoomChanged &&
        previous.lat === next.lat &&
        previous.lng === next.lng
      )
        return;
      if (previous.lat === next.lat && previous.lng === next.lng) {
        map.setZoom(zoom);
      } else {
        map.setView([next.lat, next.lng], zoomChanged ? zoom : map.getZoom());
      }
    }, [map, center.lat, center.lng, zoom]);

    // MapContainer only reads `scrollWheelZoom` when the map is created.
    useEffect(() => {
      if (!map) return;
      if (scrollWheelZoom === true || (scrollWheelZoom === "focus" && focused))
        map.scrollWheelZoom.enable();
      else map.scrollWheelZoom.disable();
    }, [map, scrollWheelZoom, focused]);

    /**
     * Stores the root element and forwards it to `ref`.
     * @param node - The root element, or `null` on unmount.
     */
    const setRoot = useCallback(
      (node: HTMLDivElement | null) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    useEffect(() => {
      map?.attributionControl?.setPrefix(attributionPrefix);
    }, [map, attributionPrefix]);

    useEffect(() => {
      /** Root element at the time the effect runs. */
      const root = rootRef.current;
      if (!map || !root) return;
      /** Re-measures the map when its container resizes. */
      const observer = new ResizeObserver(() => map.invalidateSize());
      observer.observe(root);
      return () => observer.disconnect();
    }, [map]);

    /**
     * Clears focus once it leaves the map entirely.
     * @param event - The blur event from the root element.
     */
    const onBlur = (event: FocusEvent<HTMLDivElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    };

    /** Styling state passed to the styled slots. */
    const ownerState = { ...props, focused };
    /** Whether to show the focus outline. */
    const showFocus = scrollWheelZoom === "focus" && focused;

    return (
      <GeoMapRoot
        className={[
          classes.root,
          showFocus ? classes.focused : "",
          props.className ?? "",
        ].join(" ")}
        onBlur={onBlur}
        onFocus={() => setFocused(true)}
        ownerState={ownerState}
        ref={setRoot}
        sx={props.sx}
      >
        <MapContainer
          {...props.mapOptions}
          center={center}
          className={classes.map}
          maxBounds={
            props.maxBounds === false
              ? undefined
              : (props.maxBounds ?? defaultMaxBounds)
          }
          maxBoundsViscosity={props.mapOptions?.maxBoundsViscosity ?? 1}
          maxZoom={props.maxZoom ?? 18}
          minZoom={props.minZoom ?? 2}
          ref={setMap}
          scrollWheelZoom={scrollWheelZoom === true}
          zoom={zoom}
          zoomControl={props.zoomControl ?? false}
        >
          {props.children}
        </MapContainer>
      </GeoMapRoot>
    );
  }
);

/**
 * Renders a Leaflet map themed with MUI. Compose it with layer, device, shape,
 * and control components. Shares state with the nearest `GeoMapProvider`, or
 * creates its own if there is none.
 *
 * Requires Leaflet's stylesheet (`@forest/geomap/styles/leaflet`), and must only
 * render on the client because Leaflet accesses `window` on import.
 */
const GeoMap = forwardRef<HTMLDivElement, GeoMapProps>(
  function GeoMap(props, ref) {
    /** The nearest provider, if any. */
    const context = useContext(geoMapContext);
    /** The map, to be wrapped in a provider when there isn't one. */
    const map = <GeoMapInner {...props} ref={ref} />;
    return context ? map : <GeoMapProvider>{map}</GeoMapProvider>;
  }
);

export default GeoMap;
