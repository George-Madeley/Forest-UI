"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapCircle from "@forest/geomap/components/GeoMapCircle";
import GeoMapDraw from "@forest/geomap/components/GeoMapDraw";
import GeoMapDrawControl from "@forest/geomap/components/GeoMapDrawControl";
import GeoMapFitBoundsControl from "@forest/geomap/components/GeoMapFitBoundsControl";
import GeoMapPolygon from "@forest/geomap/components/GeoMapPolygon";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapRectangle from "@forest/geomap/components/GeoMapRectangle";
import { GeoMapShape, toGeoJSON } from "@forest/geomap/utils/geoMap";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

function Shape({ shape }: { shape: GeoMapShape }) {
  switch (shape.type) {
    case "circle":
      return <GeoMapCircle center={shape.center} radius={shape.radius} />;
    case "rectangle":
      return <GeoMapRectangle bounds={shape.bounds} />;
    case "polygon":
      return <GeoMapPolygon positions={shape.positions} />;
    default:
      return null;
  }
}

export default function App() {
  const [shapes, setShapes] = useState<GeoMapShape[]>([]);

  return (
    <Stack spacing={1} sx={{ width: "100%" }}>
      <GeoMap center={[51.505, -0.09]} sx={{ height: 480 }} zoom={12}>
        <GeoMapRasterLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          name="osm"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {shapes.map((shape, index) => (
          <Shape key={index} shape={shape} />
        ))}
        <GeoMapDraw
          maxVertices={8}
          onCreate={(shape) => setShapes((prev) => [...prev, shape])}
        />
        <GeoMapDrawControl
          modes={["circle", "rectangle", "polygon"]}
          onClear={() => setShapes([])}
          orientation="horizontal"
          position="bottomcenter"
          showDeleteVertex={false}
        />
        <GeoMapFitBoundsControl kinds={["shape"]} />
      </GeoMap>
      <Typography component="pre" sx={{ fontSize: 12, overflowX: "auto" }}>
        {shapes
          .map((shape) => JSON.stringify(toGeoJSON(shape).geometry))
          .join("\n") ||
          "Draw a shape with the buttons at the bottom of the map."}
      </Typography>
    </Stack>
  );
}
