import "leaflet/dist/leaflet.css";

import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapLayerControl from "@forest/geomap/components/GeoMapLayerControl";
import GeoMapLoadingIndicator from "@forest/geomap/components/GeoMapLoadingIndicator";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapVectorLayer from "@forest/geomap/components/GeoMapVectorLayer";
import GeoMapWmsLayer from "@forest/geomap/components/GeoMapWmsLayer";
import GeoMapWmtsLayer from "@forest/geomap/components/GeoMapWmtsLayer";
import useGeoMap from "@forest/geomap/hooks/useGeoMap";
import GeoMapProvider from "@forest/geomap/providers/GeoMapProvider";

function MapState() {
  const { map, baseLayer, layers, focus, drawMode } = useGeoMap();
  return (
    <Typography variant="body2">
      map: {map ? "ready" : "null"} | baseLayer: {String(baseLayer)} | overlays:{" "}
      {layers
        .filter((l) => !l.base && l.visible)
        .map((l) => l.name)
        .join(", ") || "none"}{" "}
      | focus: {String(focus)} | drawMode: {String(drawMode)}
    </Typography>
  );
}

export default function Page() {
  return (
    <Stack spacing={2}>
      <GeoMapProvider>
        <GeoMap center={[51.5, -0.12]} zoom={10} scrollWheelZoom="focus">
          <GeoMapRasterLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            name="osm"
            title="OpenStreetMap"
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <GeoMapRasterLayer
            attribution='&copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)'
            maxNativeZoom={17}
            name="topo"
            title="OpenTopoMap"
            url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          />
          <GeoMapVectorLayer
            name="vector"
            title="Protomaps (vector)"
            url="https://demo-bucket.protomaps.com/v4.pmtiles"
          />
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
          <GeoMapRasterLayer
            attribution='&copy; <a href="https://www.openseamap.org">OpenSeaMap</a>'
            base={false}
            defaultVisible={false}
            name="seamarks"
            title="Sea marks"
            url="https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png"
          />
          <GeoMapLayerControl />
          <GeoMapLoadingIndicator />
        </GeoMap>
        <MapState />
        <GeoMapLoadingIndicator position="none" color="secondary" />
      </GeoMapProvider>
    </Stack>
  );
}
