"use client";

import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapCircle from "@forest/geomap/components/GeoMapCircle";
import GeoMapControl from "@forest/geomap/components/GeoMapControl";
import GeoMapDevice from "@forest/geomap/components/GeoMapDevice";
import GeoMapDraw from "@forest/geomap/components/GeoMapDraw";
import GeoMapDrawControl from "@forest/geomap/components/GeoMapDrawControl";
import GeoMapFitBoundsControl from "@forest/geomap/components/GeoMapFitBoundsControl";
import GeoMapFocusControl from "@forest/geomap/components/GeoMapFocusControl";
import GeoMapLayerControl from "@forest/geomap/components/GeoMapLayerControl";
import GeoMapLoadingIndicator from "@forest/geomap/components/GeoMapLoadingIndicator";
import GeoMapPolygon from "@forest/geomap/components/GeoMapPolygon";
import GeoMapPolyline from "@forest/geomap/components/GeoMapPolyline";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapRectangle from "@forest/geomap/components/GeoMapRectangle";
import GeoMapScaleControl from "@forest/geomap/components/GeoMapScaleControl";
import GeoMapVectorLayer from "@forest/geomap/components/GeoMapVectorLayer";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";
import { GeoMapPosition, GeoMapShape } from "@forest/geomap/utils/geoMap";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";

const osmAttribution =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

const mapSx = { height: "100%", borderRadius: 0 };

export function LayersDemo() {
  return (
    <GeoMap center={[46.6, 8.0]} scrollWheelZoom="focus" sx={mapSx} zoom={8}>
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)'
        maxNativeZoom={17}
        name="topo"
        title="Topographic"
        url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
      />
      <GeoMapRasterLayer
        attribution={osmAttribution}
        name="osm"
        title="Streets"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoMapVectorLayer
        name="vector"
        title="Vector"
        url="https://demo-bucket.protomaps.com/v4.pmtiles"
      />
      <GeoMapLayerControl />
      <GeoMapZoomControl />
      <GeoMapScaleControl />
      <GeoMapLoadingIndicator />
    </GeoMap>
  );
}

const depot: GeoMapPosition = [51.505, -0.09];

/** Position on an ellipse around the depot. */
function orbit(
  step: number,
  rx: number,
  ry: number,
  phase = 0
): GeoMapPosition {
  const angle = (step * Math.PI) / 45 + phase;
  return [depot[0] + ry * Math.cos(angle), depot[1] + rx * Math.sin(angle)];
}

/** Direction of travel along the ellipse, clockwise from north. */
function orbitHeading(step: number, rx: number, ry: number, phase = 0) {
  const angle = (step * Math.PI) / 45 + phase;
  return (
    ((Math.atan2(rx * Math.cos(angle), -ry * Math.sin(angle)) * 180) / Math.PI +
      360) %
    360
  );
}

export function DevicesDemo() {
  const [step, setStep] = useState(0);
  // Starts still for users who ask for reduced motion; the demo only renders
  // in the browser, so the media query is available.
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setStep((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [paused]);

  const trail = (rx: number, ry: number, phase: number) =>
    Array.from({ length: Math.min(step, 12) }, (_, i) =>
      orbit(step - 12 + i, rx, ry, phase)
    );

  return (
    <GeoMap center={depot} scrollWheelZoom="focus" sx={mapSx} zoom={13}>
      <GeoMapRasterLayer
        attribution={osmAttribution}
        name="osm"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoMapDevice
        accuracy={60}
        heading={orbitHeading(step, 0.03, 0.012, 0)}
        id="van"
        position={orbit(step, 0.03, 0.012, 0)}
        tooltip="Van 1"
        trail={trail(0.03, 0.012, 0)}
      />
      <GeoMapDevice
        color="secondary"
        heading={orbitHeading(step, 0.015, 0.02, 2)}
        id="bike"
        position={orbit(step, 0.015, 0.02, 2)}
        tooltip="Courier"
        trail={trail(0.015, 0.02, 2)}
      />
      <GeoMapDevice
        color="warning"
        icon={<LocalShippingIcon fontSize="inherit" />}
        id="depot"
        popup="Depot: 3 vehicles assigned"
        position={depot}
        tooltip="Depot"
        tooltipPermanent
      />
      <GeoMapFocusControl deviceId="van" />
      <GeoMapFitBoundsControl kinds={["device"]} />
      <GeoMapControl position="bottomleft">
        <Paper elevation={2}>
          <IconButton
            aria-label={paused ? "Play the devices" : "Pause the devices"}
            onClick={() => setPaused((wasPaused) => !wasPaused)}
          >
            {paused ? <PlayArrowIcon /> : <PauseIcon />}
          </IconButton>
        </Paper>
      </GeoMapControl>
      <GeoMapZoomControl />
    </GeoMap>
  );
}

const initialShapes: GeoMapShape[] = [
  { type: "circle", center: [51.512, -0.13], radius: 700 },
  {
    type: "polygon",
    positions: [
      [51.507, -0.075],
      [51.5, -0.05],
      [51.49, -0.07],
      [51.495, -0.095],
    ],
  },
  {
    type: "polyline",
    positions: [
      [51.49, -0.15],
      [51.495, -0.12],
      [51.488, -0.1],
    ],
  },
];

function Shape(props: {
  shape: GeoMapShape;
  onChange: (shape: GeoMapShape) => void;
}) {
  const { shape, onChange } = props;
  switch (shape.type) {
    case "circle":
      return (
        <GeoMapCircle
          center={shape.center}
          editable
          onChange={onChange}
          radius={shape.radius}
        />
      );
    case "polygon":
      return (
        <GeoMapPolygon
          color="secondary"
          editable
          maxVertices={10}
          onChange={onChange}
          positions={shape.positions}
        />
      );
    case "polyline":
      return (
        <GeoMapPolyline
          color="warning"
          dashed
          editable
          onChange={onChange}
          positions={shape.positions}
        />
      );
    case "rectangle":
      return (
        <GeoMapRectangle bounds={shape.bounds} editable onChange={onChange} />
      );
  }
}

export function DrawingDemo() {
  const [shapes, setShapes] = useState<GeoMapShape[]>(initialShapes);

  return (
    <GeoMap
      center={[51.502, -0.1]}
      scrollWheelZoom="focus"
      sx={mapSx}
      zoom={13}
    >
      <GeoMapRasterLayer
        attribution={osmAttribution}
        name="osm"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {shapes.map((shape, index) => (
        <Shape
          key={index}
          onChange={(next) =>
            setShapes((prev) => prev.map((s, i) => (i === index ? next : s)))
          }
          shape={shape}
        />
      ))}
      <GeoMapDraw
        maxVertices={10}
        onCreate={(shape) => setShapes((prev) => [...prev, shape])}
      />
      <GeoMapDrawControl
        modes={["circle", "rectangle", "polygon", "polyline"]}
        onClear={() => setShapes([])}
        orientation="horizontal"
        position="bottomcenter"
      />
      <GeoMapFitBoundsControl kinds={["shape"]} />
      <GeoMapZoomControl />
    </GeoMap>
  );
}
