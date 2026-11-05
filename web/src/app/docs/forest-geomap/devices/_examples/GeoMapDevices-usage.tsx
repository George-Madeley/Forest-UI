"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapDevice from "@forest/geomap/components/GeoMapDevice";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SensorsIcon from "@mui/icons-material/Sensors";

export default function App() {
  return (
    <GeoMap center={[51.505, -0.09]} zoom={12}>
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        name="osm"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoMapDevice
        icon={<SensorsIcon fontSize="inherit" />}
        id="sensor"
        popup={
          <>
            <b>Sensor</b>
            <br />
            51.51000 N, 0.12000 W
          </>
        }
        position={[51.51, -0.12]}
      />
      <GeoMapDevice
        color="warning"
        icon={<LocalShippingIcon fontSize="inherit" />}
        id="truck"
        position={[51.49, -0.06]}
        tooltip="Truck 7"
        tooltipPermanent
      />
      <GeoMapDevice
        accuracy={400}
        color="#2e7d32"
        heading={135}
        id="puck"
        position={[51.52, -0.04]}
        tooltip="Heading 135°"
      />
    </GeoMap>
  );
}
