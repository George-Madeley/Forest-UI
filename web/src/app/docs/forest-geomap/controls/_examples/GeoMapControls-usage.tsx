"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapCoordinates from "@forest/geomap/components/GeoMapCoordinates";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapScaleControl from "@forest/geomap/components/GeoMapScaleControl";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";

export default function App() {
  return (
    <GeoMap center={[51.505, -0.09]} zoom={12}>
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        name="osm"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoMapZoomControl orientation="horizontal" position="topcenter" />
      <GeoMapScaleControl unit="both" />
      <GeoMapCoordinates format="DDM" position="bottomright" source="cursor" />
    </GeoMap>
  );
}
