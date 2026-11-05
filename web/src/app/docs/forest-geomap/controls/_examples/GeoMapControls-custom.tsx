"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapControl from "@forest/geomap/components/GeoMapControl";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import useGeoMap from "@forest/geomap/hooks/useGeoMap";
import HomeIcon from "@mui/icons-material/Home";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";

function HomeControl() {
  const { map } = useGeoMap();
  return (
    <GeoMapControl position="middleright">
      <Paper elevation={2}>
        <IconButton
          aria-label="Go home"
          onClick={() => map?.flyTo([51.505, -0.09], 12)}
        >
          <HomeIcon />
        </IconButton>
      </Paper>
    </GeoMapControl>
  );
}

export default function App() {
  return (
    <GeoMap center={[48.85, 2.35]} zoom={10}>
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        name="osm"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <HomeControl />
    </GeoMap>
  );
}
