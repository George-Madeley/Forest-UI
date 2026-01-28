import CoordinateField from "@forest-ui/components/CoordinateField";
import InfoLabel from "@forest-ui/components/InfoLabel";
import Stack from "@mui/material/Stack";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  const [latitude, setLatitude] = useState<number>(0);
  const [longitude, setLongitude] = useState<number>(0);

  return (
    <Demo>
      <Stack gap={1} sx={{ width: "100%", maxWidth: "400px" }}>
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
