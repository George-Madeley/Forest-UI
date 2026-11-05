"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapDevice from "@forest/geomap/components/GeoMapDevice";
import GeoMapFocusControl from "@forest/geomap/components/GeoMapFocusControl";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";
import type { LatLngTuple } from "leaflet";
import { useEffect, useState } from "react";

const center: LatLngTuple = [51.505, -0.09];

function positionAt(step: number): LatLngTuple {
  const angle = (step * Math.PI) / 60;
  return [
    center[0] + 0.01 * Math.cos(angle),
    center[1] + 0.015 * Math.sin(angle),
  ];
}

export default function App() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const trail = Array.from({ length: Math.min(step, 20) }, (_, i) =>
    positionAt(step - 20 + i)
  );
  // Direction of travel along the ellipse, in degrees clockwise from north.
  const angle = (step * Math.PI) / 60;
  const heading =
    ((Math.atan2(1.5 * Math.cos(angle), -Math.sin(angle)) * 180) / Math.PI +
      360) %
    360;

  return (
    <GeoMap center={center} zoom={13}>
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        name="osm"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoMapDevice
        accuracy={80}
        autoFocus
        focusZoom={15}
        heading={heading}
        id="me"
        position={positionAt(step)}
        trail={trail}
      />
      <GeoMapFocusControl deviceId="me" />
      <GeoMapZoomControl />
    </GeoMap>
  );
}
