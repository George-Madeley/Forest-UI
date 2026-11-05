"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";

export default function App() {
  return (
    <GeoMap center={[51.505, -0.09]} scrollWheelZoom="focus" zoom={12}>
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        name="osm"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoMapZoomControl />
    </GeoMap>
  );
}
