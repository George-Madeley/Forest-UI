"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapCircle from "@forest/geomap/components/GeoMapCircle";
import GeoMapDrawControl from "@forest/geomap/components/GeoMapDrawControl";
import GeoMapPolygon from "@forest/geomap/components/GeoMapPolygon";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import { GeoMapPosition } from "@forest/geomap/utils/geoMap";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [center, setCenter] = useState<GeoMapPosition>([51.515, -0.12]);
  const [radius, setRadius] = useState(600);
  const [positions, setPositions] = useState<GeoMapPosition[]>([
    [51.505, -0.06],
    [51.495, -0.03],
    [51.48, -0.05],
    [51.485, -0.08],
  ]);

  return (
    <Stack spacing={1} sx={{ width: "100%" }}>
      <GeoMap center={[51.5, -0.08]} sx={{ height: 480 }} zoom={13}>
        <GeoMapRasterLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          name="osm"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <GeoMapCircle
          center={center}
          editable
          onChange={(shape) => {
            setCenter(shape.center);
            setRadius(shape.radius);
          }}
          radius={radius}
        />
        <GeoMapPolygon
          editable
          maxVertices={8}
          onChange={(shape) => setPositions(shape.positions)}
          positions={positions}
        />
        {/* Only the delete point button: no drawing tools. */}
        <GeoMapDrawControl modes={[]} />
      </GeoMap>
      <Typography variant="body2">
        Circle: {Math.round(radius)} m around{" "}
        {center.map((v) => v.toFixed(5)).join(", ")}
        <br />
        Polygon: {positions.length} vertices
      </Typography>
    </Stack>
  );
}
