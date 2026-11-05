"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapLayerControl from "@forest/geomap/components/GeoMapLayerControl";
import GeoMapWmsLayer from "@forest/geomap/components/GeoMapWmsLayer";
import GeoMapWmtsLayer from "@forest/geomap/components/GeoMapWmtsLayer";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";

export default function App() {
  return (
    <GeoMap center={[48, 10]} zoom={4}>
      <GeoMapWmsLayer
        attribution='&copy; <a href="https://www.terrestris.de">terrestris</a>, OpenStreetMap'
        layers="OSM-WMS"
        name="wms"
        title="terrestris (WMS)"
        url="https://ows.terrestris.de/osm/service"
      />
      <GeoMapWmtsLayer
        attribution="NASA GIBS"
        format="image/jpeg"
        layer="MODIS_Terra_CorrectedReflectance_TrueColor"
        maxNativeZoom={9}
        name="wmts"
        tileMatrixSet="GoogleMapsCompatible_Level9"
        title="NASA MODIS (WMTS)"
        url="https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/wmts.cgi"
      />
      <GeoMapLayerControl />
      <GeoMapZoomControl />
    </GeoMap>
  );
}
