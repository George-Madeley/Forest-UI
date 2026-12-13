"use client";
import CoordinateField from "@forest/ui/components/CoordinateField";
import InfoLabel from "@forest/ui/components/InfoLabel";
import { Decimal } from "@forest/ui/utils/coordinates";
import Stack from "@mui/material/Stack";
import { useState } from "react";

export default function App() {
  const [latitude, setLatitude] = useState<Decimal>({
    degrees: 0,
    cardinal: "N",
  });
  const [longitude, setLongitude] = useState<Decimal>({
    degrees: 0,
    cardinal: "E",
  });

  return (
    <Stack spacing={1} sx={{ width: "100%", maxWidth: "600px" }}>
      <InfoLabel info="Latitude in decimal format" label="Latitude">
        <CoordinateField
          direction="lat"
          fullWidth
          onChange={(_event, value) => setLatitude(value)}
          value={latitude}
        />
      </InfoLabel>
      <InfoLabel info="Longitude in decimal format" label="Longitude">
        <CoordinateField
          direction="lng"
          fullWidth
          onChange={(_event, value) => setLongitude(value)}
          value={longitude}
        />
      </InfoLabel>
    </Stack>
  );
}
