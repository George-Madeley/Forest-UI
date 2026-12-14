"use client";
import "leaflet/dist/leaflet.css";

import GeoMap from "@forest/geomap/components/GeoMap";
import GeoMapLayers from "@forest/geomap/components/GeoMapLayers";
import GeoMapZoomControl from "@forest/geomap/components/GeoMapZoomControl";
import {
  checkLayerUrl,
  defaultLayerUrlProblemMessages,
  GeoMapLayerSource,
} from "@forest/geomap/utils/geoMapLayerUrl";
import visuallyHidden from "@forest/ui/styles/visuallyHidden";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { FormEvent, useRef, useState } from "react";

export default function App() {
  const [layers, setLayers] = useState<GeoMapLayerSource[]>([
    { type: "raster", url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png" },
    {
      type: "wms",
      url: "https://ows.terrestris.de/osm/service?LAYERS=OSM-WMS",
      title: "terrestris (WMS)",
      attribution: "&copy; terrestris, OpenStreetMap",
    },
  ]);
  const [url, setUrl] = useState("");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const problem = checkLayerUrl("raster", url);

  const add = (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (problem) {
      inputRef.current?.focus();
      return;
    }
    setLayers([...layers, { type: "raster", url }]);
    setStatus(`Layer added, ${layers.length + 1} layers`);
    setUrl("");
    setTouched(false);
  };

  return (
    <Stack spacing={1} sx={{ width: "100%" }}>
      <GeoMap center={[48, 10]} zoom={4}>
        <GeoMapLayers layers={layers} namePrefix="example" />
        <GeoMapZoomControl />
      </GeoMap>
      <Stack component="form" direction="row" onSubmit={add} spacing={1}>
        <TextField
          error={touched && Boolean(problem)}
          fullWidth
          helperText={
            touched && problem ? defaultLayerUrlProblemMessages[problem] : " "
          }
          inputRef={inputRef}
          label="Raster tile URL"
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          size="small"
          value={url}
        />
        <Button sx={{ alignSelf: "flex-start" }} type="submit">
          Add layer
        </Button>
      </Stack>
      <Box role="status" sx={visuallyHidden}>
        {status}
      </Box>
    </Stack>
  );
}
