"use client";

import { useThemeProps } from "@mui/material/styles";
import {
  LatLng,
  latLng,
  latLngBounds,
  LeafletKeyboardEvent,
  LeafletMouseEvent,
  PathOptions,
} from "leaflet";
import { useEffect, useMemo, useState } from "react";
import {
  Circle,
  CircleMarker,
  Polygon,
  Polyline,
  Rectangle,
} from "react-leaflet";

import useGeoMap from "../../hooks/useGeoMap";
import useGeoMapColor, { GeoMapColor } from "../../hooks/useGeoMapColor";
import { GeoMapPosition, GeoMapShape } from "../../utils/geoMap";
import geoMapClasses from "../GeoMap/geoMapClasses";

/**
 * GeoMap Draw Props
 */
export interface GeoMapDrawProps {
  /**
   * Called with each finished shape, at full precision.
   */
  onCreate: (shape: GeoMapShape) => void;
  /**
   * Colour of the shape being drawn: a palette key or any CSS colour.
   * @default "primary"
   */
  color?: GeoMapColor;
  /**
   * Fewest vertices a polygon can be finished with.
   * @default 3
   */
  minVertices?: number;
  /**
   * Most vertices a polygon or polyline can have. The shape is finished
   * automatically when it is reached.
   */
  maxVertices?: number;
  /**
   * How close, in pixels, a click must be to the first vertex to close a
   * polygon, or to the last point to finish a polyline.
   * @default 12
   */
  snapDistance?: number;
  /**
   * Whether to leave drawing mode after a shape is finished.
   * @default true
   */
  exitOnCreate?: boolean;
}

/**
 * Converts a Leaflet position to a tuple.
 * @param position - The Leaflet position.
 * @returns The position as `[latitude, longitude]`.
 */
const toTuple = (position: LatLng): GeoMapPosition => [
  position.lat,
  position.lng,
];

/**
 * Lets the user draw the shape chosen by the provider's `drawMode`, usually
 * set with `GeoMapDrawControl`. Renders the shape in progress only; the app
 * stores finished shapes from `onCreate` and renders them itself.
 *
 * - Circle: click the centre, then click again to set the radius.
 * - Rectangle: click one corner, then the opposite corner.
 * - Polygon: click each vertex; click the first vertex or press Enter to
 *   finish.
 * - Polyline: click each point; click the last point or press Enter to finish.
 *
 * Right-click or Backspace removes the last point. Escape cancels. While the
 * map has focus, Space adds a point at the map's centre, so shapes can be
 * drawn from the keyboard by panning with the arrow keys.
 */
export default function GeoMapDraw(inProps: GeoMapDrawProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapDrawProps = useThemeProps({
    props: inProps,
    name: "ForestGeoMapDraw",
  });
  /** Props, destructured for hook dependencies. */
  const { onCreate, maxVertices } = themedProps;
  /** Fewest polygon vertices. */
  const minVertices = themedProps.minVertices ?? 3;
  /** Snap distance in pixels. */
  const snapDistance = themedProps.snapDistance ?? 12;
  /** Whether to leave drawing mode after finishing. */
  const exitOnCreate = themedProps.exitOnCreate ?? true;
  /** Resolved colour. */
  const color = useGeoMapColor(themedProps.color ?? "primary");
  /** Shared map state. */
  const { map, drawMode, setDrawMode } = useGeoMap();
  /** Points clicked so far. */
  const [points, setPoints] = useState<LatLng[]>([]);
  /** Position of the mouse. */
  const [cursor, setCursor] = useState<LatLng | null>(null);
  /** Draw mode the points belong to. */
  const [pointsMode, setPointsMode] = useState(drawMode);

  if (pointsMode !== drawMode) {
    setPointsMode(drawMode);
    setPoints([]);
    setCursor(null);
  }

  useEffect(() => {
    if (!map || !drawMode) return;
    /** The map container. */
    const container = map.getContainer();
    /** Whether double-click zoom was enabled before drawing. */
    const doubleClickZoom = map.doubleClickZoom.enabled();
    container.classList.add(geoMapClasses.drawing);
    map.doubleClickZoom.disable();
    return () => {
      container.classList.remove(geoMapClasses.drawing);
      if (doubleClickZoom) map.doubleClickZoom.enable();
    };
  }, [map, drawMode]);

  useEffect(() => {
    if (!map || !drawMode) return;

    /**
     * Reports a finished shape and resets.
     * @param shape - The finished shape.
     */
    const finish = (shape: GeoMapShape) => {
      onCreate(shape);
      setPoints([]);
      if (exitOnCreate) setDrawMode(null);
    };

    /**
     * Whether two positions are within the snap distance on screen.
     * @param a - First position.
     * @param b - Second position.
     * @returns `true` if they are close enough to snap.
     */
    const near = (a: LatLng, b: LatLng) =>
      map.latLngToContainerPoint(a).distanceTo(map.latLngToContainerPoint(b)) <=
      snapDistance;

    /**
     * Finishes a polygon or polyline from the given points, if it is valid.
     * @param vertices - The points to finish with.
     */
    const finishPath = (vertices: LatLng[]) => {
      if (drawMode === "polygon" && vertices.length >= minVertices)
        finish({ type: "polygon", positions: vertices.map(toTuple) });
      else if (drawMode === "polyline" && vertices.length >= 2)
        finish({ type: "polyline", positions: vertices.map(toTuple) });
    };

    /**
     * Adds a point, or finishes the shape.
     * @param position - Where the point goes.
     */
    const addPoint = (position: LatLng) => {
      if (drawMode === "circle" || drawMode === "rectangle") {
        if (points.length === 0) {
          setPoints([position]);
          return;
        }
        /** First click. */
        const start = points[0];
        if (drawMode === "circle") {
          finish({
            type: "circle",
            center: toTuple(start),
            radius: start.distanceTo(position),
          });
        } else {
          /** Bounds of the two corners. */
          const bounds = latLngBounds(start, position);
          finish({
            type: "rectangle",
            bounds: [
              toTuple(bounds.getSouthWest()),
              toTuple(bounds.getNorthEast()),
            ],
          });
        }
        return;
      }
      if (
        drawMode === "polygon" &&
        points.length > 0 &&
        near(points[0], position)
      ) {
        finishPath(points);
        return;
      }
      if (
        drawMode === "polyline" &&
        points.length > 0 &&
        near(points[points.length - 1], position)
      ) {
        finishPath(points);
        return;
      }
      /** Points including the new one. */
      const next = [...points, position];
      if (maxVertices !== undefined && next.length >= maxVertices) {
        finishPath(next);
        return;
      }
      setPoints(next);
    };

    /**
     * Adds a point where the map was clicked.
     * @param event - The map click.
     */
    const onClick = (event: LeafletMouseEvent) => addPoint(event.latlng);

    /** Removes the last point. */
    const undo = () => setPoints((prev) => prev.slice(0, -1));
    /**
     * Handles drawing keys.
     * @param event - The keyboard event.
     */
    const onKeyDown = (event: LeafletKeyboardEvent) => {
      /** The pressed key. */
      const key = event.originalEvent.key;
      if (key === "Escape") {
        if (points.length) setPoints([]);
        else setDrawMode(null);
      } else if (key === "Backspace") {
        undo();
      } else if (key === "Enter") {
        finishPath(points);
      } else if (key === " ") {
        // Keyboard users pan with the arrow keys and add the point at the
        // centre.
        event.originalEvent.preventDefault();
        addPoint(map.getCenter());
      }
    };

    map.on("click", onClick);
    map.on("contextmenu", undo);
    map.on("keydown", onKeyDown);
    return () => {
      map.off("click", onClick);
      map.off("contextmenu", undo);
      map.off("keydown", onKeyDown);
    };
  }, [
    map,
    drawMode,
    points,
    onCreate,
    setDrawMode,
    exitOnCreate,
    minVertices,
    maxVertices,
    snapDistance,
  ]);

  /** Whether a shape is in progress, so the preview follows the mouse. */
  const drawing = !!drawMode && points.length > 0;
  useEffect(() => {
    if (!map || !drawing) return;
    /**
     * Tracks the mouse for the preview.
     * @param event - The mouse event.
     */
    const onMouseMove = (event: LeafletMouseEvent) => setCursor(event.latlng);
    map.on("mousemove", onMouseMove);
    return () => {
      map.off("mousemove", onMouseMove);
      setCursor(null);
    };
  }, [map, drawing]);

  /** Style of the shape in progress. */
  const pathOptions = useMemo<PathOptions>(
    () => ({ color, weight: 2, dashArray: "6 6", fillOpacity: 0.1 }),
    [color]
  );
  /** Style of the guide line. */
  const guideOptions = useMemo<PathOptions>(
    () => ({ color, weight: 1, dashArray: "2 6" }),
    [color]
  );
  /** Style of the vertex markers. */
  const vertexOptions = useMemo<PathOptions>(
    () => ({ color, weight: 2, fillColor: "#fff", fillOpacity: 1 }),
    [color]
  );

  if (!drawMode || points.length === 0) return null;
  /** First point. */
  const start = points[0];
  /** Points plus the mouse position. */
  const withCursor = cursor ? [...points, cursor] : points;

  return (
    <>
      {drawMode === "circle" && cursor && (
        <>
          <Circle
            center={start}
            interactive={false}
            pathOptions={pathOptions}
            radius={start.distanceTo(cursor)}
          />
          <Polyline
            interactive={false}
            pathOptions={guideOptions}
            positions={[start, cursor]}
          />
        </>
      )}
      {drawMode === "rectangle" && cursor && (
        <Rectangle
          bounds={latLngBounds(start, cursor)}
          interactive={false}
          pathOptions={pathOptions}
        />
      )}
      {drawMode === "polygon" && (
        <Polygon
          interactive={false}
          pathOptions={pathOptions}
          positions={withCursor}
        />
      )}
      {drawMode === "polyline" && (
        <Polyline
          interactive={false}
          pathOptions={pathOptions}
          positions={withCursor}
        />
      )}
      {points.map((point, index) => (
        <CircleMarker
          center={latLng(point)}
          interactive={false}
          key={index}
          pathOptions={vertexOptions}
          radius={index === 0 && drawMode === "polygon" ? 6 : 4}
        />
      ))}
    </>
  );
}
