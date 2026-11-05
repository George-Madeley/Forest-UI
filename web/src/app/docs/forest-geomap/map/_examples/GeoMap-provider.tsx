"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapCoordinates from "@forest/geomap/components/GeoMapCoordinates";
import GeoMapDevice from "@forest/geomap/components/GeoMapDevice";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import useGeoMap from "@forest/geomap/hooks/useGeoMap";
import GeoMapProvider from "@forest/geomap/providers/GeoMapProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

function Toolbar() {
  const { focus, setFocus, fitFeatures } = useGeoMap();
  return (
    <Stack direction="row" spacing={1}>
      <Button
        onClick={() => setFocus(focus === "van" ? null : "van")}
        variant={focus === "van" ? "contained" : "outlined"}
      >
        Follow van
      </Button>
      <Button onClick={() => fitFeatures()} variant="outlined">
        Show all
      </Button>
    </Stack>
  );
}

export default function App() {
  return (
    <GeoMapProvider>
      <Stack spacing={1} sx={{ width: "100%" }}>
        <Toolbar />
        <GeoMap center={[51.505, -0.09]} sx={{ height: 480 }} zoom={11}>
          <GeoMapRasterLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            name="osm"
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <GeoMapDevice id="van" position={[51.52, -0.12]} tooltip="Van" />
          <GeoMapDevice
            color="secondary"
            id="truck"
            position={[51.47, -0.02]}
            tooltip="Truck"
          />
        </GeoMap>
        <GeoMapCoordinates format="DMS" position="none" />
      </Stack>
    </GeoMapProvider>
  );
}
