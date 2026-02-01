import CoordinateField from "@forest/ui/components/CoordinateField";
import InfoLabel from "@forest/ui/components/InfoLabel";
import Stack from "@mui/material/Stack";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  const [latitude, setLatitude] = useState<number>(0);

  return (
    <Demo>
      <Stack gap={1} sx={{ width: "100%", maxWidth: "600px" }}>
        <InfoLabel info="Decimal format" label="Decimal">
          <CoordinateField
            direction="lat"
            format="decimal"
            fullWidth
            gap={1}
            onChange={setLatitude}
            split
            value={latitude}
          />
        </InfoLabel>
        <InfoLabel info="Degrees Decimal Minutes format" label="DDM">
          <CoordinateField
            direction="lat"
            format="DDM"
            fullWidth
            gap={1}
            onChange={setLatitude}
            split
            value={latitude}
          />
        </InfoLabel>
        <InfoLabel info="Degrees Minutes Seconds format" label="DMS">
          <CoordinateField
            direction="lat"
            format="DMS"
            fullWidth
            gap={1}
            onChange={setLatitude}
            split
            value={latitude}
          />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
