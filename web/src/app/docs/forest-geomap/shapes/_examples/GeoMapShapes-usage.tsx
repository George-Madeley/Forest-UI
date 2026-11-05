"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapCircle from "@forest/geomap/components/GeoMapCircle";
import GeoMapPolygon from "@forest/geomap/components/GeoMapPolygon";
import GeoMapPolyline from "@forest/geomap/components/GeoMapPolyline";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapRectangle from "@forest/geomap/components/GeoMapRectangle";

export default function App() {
  return (
    <GeoMap center={[51.505, -0.09]} zoom={12}>
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        name="osm"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoMapCircle center={[51.52, -0.13]} popup="Depot" radius={800} />
      <GeoMapPolygon
        color="error"
        popup="Restricted zone"
        positions={[
          [51.51, -0.05],
          [51.5, -0.02],
          [51.48, -0.05],
        ]}
      />
      <GeoMapPolyline
        color="warning"
        dashed
        positions={[
          [51.48, -0.15],
          [51.49, -0.12],
          [51.485, -0.09],
        ]}
        tooltip="Route"
      />
      <GeoMapRectangle
        bounds={[
          [51.525, -0.06],
          [51.535, -0.03],
        ]}
        color="#00897b"
        fillOpacity={0.4}
      />
    </GeoMap>
  );
}
