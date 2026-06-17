import CoordinateField from "@forest/ui/components/CoordinateField";
import InfoLabel from "@forest/ui/components/InfoLabel";
import { Decimal } from "@forest/ui/utils/coordinates";
import Stack from "@mui/material/Stack";
import { useState } from "react";

import Demo from "./Demo";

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
    <Demo>
      <Stack spacing={1} sx={{ width: "100%", maxWidth: "600px" }}>
        <InfoLabel info="Latitude in decimal format" label="Latitude">
          <CoordinateField
            direction="lat"
            fullWidth
            onChange={setLatitude}
            value={latitude}
          />
        </InfoLabel>
        <InfoLabel info="Longitude in decimal format" label="Longitude">
          <CoordinateField
            direction="lng"
            fullWidth
            onChange={setLongitude}
            value={longitude}
          />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
