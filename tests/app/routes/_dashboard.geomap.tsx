import "leaflet/dist/leaflet.css";

import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { TileLayer } from "react-leaflet";

import GeoMap from "@forest/geomap/components/GeoMap";
import useGeoMap from "@forest/geomap/hooks/useGeoMap";
import GeoMapProvider from "@forest/geomap/providers/GeoMapProvider";

function MapState() {
  const { map, baseLayer, focus, drawMode } = useGeoMap();
  return (
    <Typography variant="body2">
      map: {map ? "ready" : "null"} | baseLayer: {String(baseLayer)} | focus:{" "}
      {String(focus)} | drawMode: {String(drawMode)}
    </Typography>
  );
}

export default function Page() {
  return (
    <Stack spacing={2}>
      <GeoMapProvider>
        <GeoMap center={[51.5, -0.12]} zoom={10} scrollWheelZoom="focus">
          {/* Temporary until GeoMapRasterLayer lands in phase 2 */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </GeoMap>
        <MapState />
      </GeoMapProvider>
      <GeoMap sx={{ height: 250 }} />
    </Stack>
  );
}
