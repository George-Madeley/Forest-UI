"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapDownloadControl from "@forest/geomap/components/GeoMapDownloadControl";
import GeoMapOfflineList from "@forest/geomap/components/GeoMapOfflineList";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";
import GeoMapProvider from "@forest/geomap/providers/GeoMapProvider";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <GeoMapProvider>
      <Stack spacing={1} sx={{ width: "100%" }}>
        <GeoMap center={[51.505, -0.09]} sx={{ height: 480 }} zoom={14}>
          <GeoMapRasterLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            name="osm"
            offline="cache-first"
            title="OpenStreetMap"
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <GeoMapZoomControl />
          {/* A small limit: public tile servers forbid bulk downloads. */}
          <GeoMapDownloadControl defaultZoomRange={[14, 15]} maxTiles={100} />
        </GeoMap>
        <GeoMapOfflineList />
      </Stack>
    </GeoMapProvider>
  );
}
