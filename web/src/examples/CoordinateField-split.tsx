import { useState } from "react";

import CoordinateField from "@forest-ui/components/CoordinateField";
import InfoLabel from "@forest-ui/components/InfoLabel";
import Stack from "@mui/material/Stack";

import Demo from "./Demo";

export default function App() {
  const [latitude, setLatitude] = useState<number>(0);

  return (
    <Demo>
      <Stack gap={1} sx={{ width: "100%", maxWidth: "600px" }}>
        <InfoLabel label="Decimal" info="Decimal format">
          <CoordinateField
            fullWidth
            split
            value={latitude}
            onChange={setLatitude}
            direction="lat"
            format="decimal"
            gap={1}
          />
        </InfoLabel>
        <InfoLabel label="DDM" info="Degrees Decimal Minutes format">
          <CoordinateField
            fullWidth
            split
            value={latitude}
            onChange={setLatitude}
            direction="lat"
            format="DDM"
            gap={1}
          />
        </InfoLabel>
        <InfoLabel label="DMS" info="Degrees Minutes Seconds format">
          <CoordinateField
            fullWidth
            split
            value={latitude}
            onChange={setLatitude}
            direction="lat"
            format="DMS"
            gap={1}
          />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
