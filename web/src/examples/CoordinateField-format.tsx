import { useState } from "react";

import CoordinateField from "@forest-ui/components/CoordinateField";
import InfoLabel from "@forest-ui/components/InfoLabel";
import Stack from "@mui/material/Stack";

import Demo from "./Demo";

export default function App() {
  const [latitude, setLatitude] = useState<number>(0);

  return (
    <Demo>
      <Stack gap={1} sx={{ width: "100%", maxWidth: "400px" }}>
        <InfoLabel label="Decimal" info="Decimal format">
          <CoordinateField
            fullWidth
            value={latitude}
            onChange={setLatitude}
            direction="lat"
            format="decimal"
          />
        </InfoLabel>
        <InfoLabel label="DDM" info="Degrees Decimal Minutes format">
          <CoordinateField
            fullWidth
            value={latitude}
            onChange={setLatitude}
            direction="lat"
            format="DDM"
          />
        </InfoLabel>
        <InfoLabel label="DMS" info="Degrees Minutes Seconds format">
          <CoordinateField
            fullWidth
            value={latitude}
            onChange={setLatitude}
            direction="lat"
            format="DMS"
          />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
