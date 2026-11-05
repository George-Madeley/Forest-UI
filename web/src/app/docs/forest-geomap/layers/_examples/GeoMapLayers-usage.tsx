"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapLayerControl from "@forest/geomap/components/GeoMapLayerControl";
import GeoMapLoadingIndicator from "@forest/geomap/components/GeoMapLoadingIndicator";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";

export default function App() {
  return (
    <GeoMap center={[46.8, 8.2]} zoom={7}>
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        name="osm"
        title="Streets"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)'
        maxNativeZoom={17}
        name="topo"
        title="Topographic"
        url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
      />
      <GeoMapRasterLayer
        attribution='&copy; <a href="https://www.openseamap.org">OpenSeaMap</a>'
        base={false}
        defaultVisible={false}
        name="seamarks"
        title="Sea marks"
        url="https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png"
      />
      <GeoMapLayerControl />
      <GeoMapZoomControl />
      <GeoMapLoadingIndicator />
    </GeoMap>
  );
}
