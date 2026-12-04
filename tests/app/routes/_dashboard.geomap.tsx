import "leaflet/dist/leaflet.css";

import SensorsIcon from "@mui/icons-material/Sensors";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { LatLngTuple } from "leaflet";
import { useEffect, useState } from "react";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapCircle from "@forest/geomap/components/GeoMapCircle";
import GeoMapCoordinates from "@forest/geomap/components/GeoMapCoordinates";
import GeoMapDownloadControl from "@forest/geomap/components/GeoMapDownloadControl";
import GeoMapDraw from "@forest/geomap/components/GeoMapDraw";
import GeoMapDrawControl from "@forest/geomap/components/GeoMapDrawControl";
import GeoMapFitBoundsControl from "@forest/geomap/components/GeoMapFitBoundsControl";
import GeoMapOfflineList from "@forest/geomap/components/GeoMapOfflineList";
import GeoMapPolygon from "@forest/geomap/components/GeoMapPolygon";
import GeoMapPolyline from "@forest/geomap/components/GeoMapPolyline";
import GeoMapRectangle from "@forest/geomap/components/GeoMapRectangle";
import GeoMapScaleControl from "@forest/geomap/components/GeoMapScaleControl";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";
import GeoMapDevice from "@forest/geomap/components/GeoMapDevice";
import GeoMapFocusControl from "@forest/geomap/components/GeoMapFocusControl";
import GeoMapLayerControl from "@forest/geomap/components/GeoMapLayerControl";
import GeoMapLoadingIndicator from "@forest/geomap/components/GeoMapLoadingIndicator";
import GeoMapRasterLayer from "@forest/geomap/components/GeoMapRasterLayer";
import GeoMapVectorLayer from "@forest/geomap/components/GeoMapVectorLayer";
import GeoMapWmsLayer from "@forest/geomap/components/GeoMapWmsLayer";
import GeoMapWmtsLayer from "@forest/geomap/components/GeoMapWmtsLayer";
import useGeoMap from "@forest/geomap/hooks/useGeoMap";
import GeoMapProvider from "@forest/geomap/providers/GeoMapProvider";
import { GeoMapShape, toGeoJSON } from "@forest/geomap/utils/geoMap";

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

const centre: LatLngTuple = [51.5, -0.12];

/** Moves a device around a circle once per second. */
function useSimulatedDevice(hasFix: boolean) {
  const [step, setStep] = useState(0);
  const [trail, setTrail] = useState<LatLngTuple[]>([]);
  useEffect(() => {
    const timer = setInterval(() => setStep((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);
  const angle = (step * Math.PI) / 60;
  const position: LatLngTuple = [
    centre[0] + 0.02 * Math.cos(angle),
    centre[1] + 0.03 * Math.sin(angle),
  ];
  const heading = (90 - (angle * 180) / Math.PI + 360) % 360;
  useEffect(() => {
    if (hasFix) setTrail((t) => [...t.slice(-100), position]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, hasFix]);
  return { position: hasFix ? position : null, heading, trail };
}

type Zone = GeoMapShape & { id: string };

const initialZones: Zone[] = [
  { id: "zone-circle", type: "circle", center: [51.53, -0.05], radius: 1500 },
  {
    id: "zone-polygon",
    type: "polygon",
    positions: [
      [51.47, -0.02],
      [51.49, 0.03],
      [51.45, 0.05],
    ],
  },
  {
    id: "zone-line",
    type: "polyline",
    positions: [
      [51.44, -0.25],
      [51.46, -0.2],
      [51.45, -0.15],
    ],
  },
  {
    id: "zone-rect",
    type: "rectangle",
    bounds: [
      [51.55, -0.22],
      [51.58, -0.16],
    ],
  },
];

let nextZone = 0;

function ZoneShape(props: {
  zone: Zone;
  editable: boolean;
  onChange: (zone: Zone) => void;
}) {
  const { zone, editable } = props;
  const onChange = (shape: GeoMapShape) =>
    props.onChange({ ...shape, id: zone.id });
  const common = { id: zone.id, editable, onChange, popup: zone.id } as const;
  switch (zone.type) {
    case "circle":
      return (
        <GeoMapCircle
          {...common}
          center={zone.center}
          onChange={onChange}
          radius={zone.radius}
        />
      );
    case "polygon":
      return (
        <GeoMapPolygon
          {...common}
          maxVertices={8}
          onChange={onChange}
          positions={zone.positions}
        />
      );
    case "polyline":
      return (
        <GeoMapPolyline
          {...common}
          color="warning"
          dashed
          onChange={onChange}
          positions={zone.positions}
        />
      );
    case "rectangle":
      return (
        <GeoMapRectangle
          {...common}
          bounds={zone.bounds}
          color="info"
          onChange={onChange}
        />
      );
  }
}

export default function Page() {
  const [hasFix, setHasFix] = useState(true);
  const [zones, setZones] = useState<Zone[]>(initialZones);
  const [editable, setEditable] = useState(true);
  const updateZone = (zone: Zone) =>
    setZones((prev) => prev.map((z) => (z.id === zone.id ? zone : z)));
  const me = useSimulatedDevice(hasFix);
  return (
    <Stack spacing={2}>
      <GeoMapProvider>
        <GeoMap center={[51.5, -0.12]} zoom={10} scrollWheelZoom="focus">
          <GeoMapRasterLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            name="osm"
            offline="cache-first"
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
            offline="network-first"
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
          <GeoMapDevice
            accuracy={150}
            autoFocus
            heading={me.heading}
            id="me"
            popup={
              <>
                <b>This device</b>
                <br />
                {me.position &&
                  `${me.position[0].toFixed(5)}, ${me.position[1].toFixed(5)}`}
              </>
            }
            position={me.position}
            title="This device"
            trail={me.trail}
            trailLength={30}
          />
          <GeoMapDevice
            color="secondary"
            icon={<SensorsIcon fontSize="inherit" />}
            id="sensor"
            popup="Sensor (pin with MUI icon)"
            position={[51.52, -0.1]}
            tooltip="Sensor"
          />
          <GeoMapDevice
            color="#e65100"
            id="unit-7"
            position={[51.48, -0.16]}
            tooltip="Unit 7"
            tooltipPermanent
          />
          <GeoMapDevice
            color="success"
            heading={45}
            icon={<SensorsIcon fontSize="inherit" />}
            id="none-variant"
            popup="variant none, rotated 45°"
            position={[51.51, -0.2]}
            variant="none"
          />
          {zones.map((zone) => (
            <ZoneShape
              editable={editable}
              key={zone.id}
              onChange={updateZone}
              zone={zone}
            />
          ))}
          <GeoMapDraw
            maxVertices={8}
            onCreate={(shape) =>
              setZones((prev) => [
                ...prev,
                { ...shape, id: `drawn-${nextZone++}` },
              ])
            }
          />
          <GeoMapDrawControl
            modes={["circle", "polygon", "rectangle", "polyline"]}
            onClear={() => setZones([])}
            orientation="horizontal"
            position="bottomcenter"
          />
          <GeoMapFitBoundsControl />
          <GeoMapFocusControl deviceId="me" disabled={!me.position} />
          <GeoMapLayerControl />
          <GeoMapZoomControl />
          <GeoMapScaleControl unit="both" />
          <GeoMapCoordinates format="DMS" source="cursor" />
          {/* Small limit: public tile servers forbid bulk downloads. */}
          <GeoMapDownloadControl maxTiles={300} />
          <GeoMapLoadingIndicator />
        </GeoMap>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <MapState />
          <Button onClick={() => setHasFix((f) => !f)} variant="outlined">
            {hasFix ? "Lose fix" : "Regain fix"}
          </Button>
          <Button onClick={() => setEditable((e) => !e)} variant="outlined">
            {editable ? "Lock shapes" : "Edit shapes"}
          </Button>
        </Stack>
        <GeoMapCoordinates format="DDM" position="none" />
        <GeoMapOfflineList />
        <Typography
          component="pre"
          sx={{ fontSize: 11, maxHeight: 200, overflow: "auto" }}
          variant="body2"
        >
          {zones
            .map((z) => `${z.id}: ${JSON.stringify(toGeoJSON(z).geometry)}`)
            .join("\n")}
        </Typography>
        <GeoMapLoadingIndicator position="none" color="secondary" />
      </GeoMapProvider>
    </Stack>
  );
}
