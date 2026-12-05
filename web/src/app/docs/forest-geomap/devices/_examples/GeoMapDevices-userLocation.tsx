"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapDevice from "@forest/geomap/components/GeoMapDevice";
import GeoMapFocusControl from "@forest/geomap/components/GeoMapFocusControl";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import useGeoMapUserLocation from "@forest/geomap/hooks/useGeoMapUserLocation";
import Alert from "@mui/material/Alert";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import { useState } from "react";

export default function App() {
  const [enabled, setEnabled] = useState(false);
  const { location, error } = useGeoMapUserLocation(enabled);

  return (
    <Stack spacing={2}>
      <FormControlLabel
        control={
          <Switch
            checked={enabled}
            onChange={(event) => setEnabled(event.target.checked)}
          />
        }
        label="Show my location"
      />
      {error && <Alert severity="warning">{error}</Alert>}
      <GeoMap center={[51.505, -0.09]} zoom={12}>
        <GeoMapRasterLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          name="osm"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <GeoMapDevice
          accuracy={location?.accuracy}
          autoFocus
          heading={location?.heading}
          id="me"
          position={location && [location.latitude, location.longitude]}
          title="You"
        />
        <GeoMapFocusControl deviceId="me" />
      </GeoMap>
    </Stack>
  );
}
