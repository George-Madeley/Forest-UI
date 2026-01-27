import { useState } from "react";

import CoordinateField from "@forest-ui/components/CoordinateField";
import InfoLabel from "@forest-ui/components/InfoLabel";
import Stack from "@mui/material/Stack";

import Demo from "./Demo";

export default function App() {
  const [latitude, setLatitude] = useState<number>(0);
  const [longitude, setLongitude] = useState<number>(0);

  return (
    <Demo>
      <Stack gap={1} sx={{ width: "100%", maxWidth: "400px" }}>
        <InfoLabel label="Latitude" info="Latitude in decimal format">
          <CoordinateField
            fullWidth
            value={latitude}
            onChange={setLatitude}
            direction="lat"
          />
        </InfoLabel>
        <InfoLabel label="Longitude" info="Longitude in decimal format">
          <CoordinateField
            fullWidth
            value={longitude}
            onChange={setLongitude}
            direction="lng"
          />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
