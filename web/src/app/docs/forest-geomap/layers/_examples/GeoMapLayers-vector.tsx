"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapVectorLayer from "@forest/geomap/components/GeoMapVectorLayer";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";

export default function App() {
  return (
    <GeoMap center={[40.73, -73.99]} zoom={12}>
      {/* The flavor follows the light/dark colour scheme by default. */}
      <GeoMapVectorLayer
        name="vector"
        url="https://demo-bucket.protomaps.com/v4.pmtiles"
      />
      <GeoMapZoomControl />
    </GeoMap>
  );
}
