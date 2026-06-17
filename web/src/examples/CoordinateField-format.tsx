import CoordinateField from "@forest/ui/components/CoordinateField";
import {
  DDM,
  Decimal,
  DMS,
  toDDM,
  toDMS,
  toNumber,
} from "@forest/ui/utils/coordinates";
import Stack from "@mui/material/Stack";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  const [decimal, setDecimal] = useState<Decimal>({
    degrees: 0,
    cardinal: "N",
  });

  const ddm: DDM = {
    ...toDDM(decimal.degrees, "lat"),
    cardinal: decimal.cardinal,
  };

  const dms: DMS = {
    ...toDMS(decimal.degrees, "lat"),
    cardinal: decimal.cardinal,
  };

  const handleDdmChange = (ddm: DDM) => {
    const value = toNumber(ddm);
    setDecimal({
      degrees: Math.abs(value),
      cardinal: ddm.cardinal,
    });
  };

  const handleDmsChange = (dms: DMS) => {
    const value = toNumber(dms);
    setDecimal({
      degrees: Math.abs(value),
      cardinal: dms.cardinal,
    });
  };

  return (
    <Demo>
      <Stack spacing={1} sx={{ width: "100%", maxWidth: "600px" }}>
        <CoordinateField
          direction="lat"
          fullWidth
          onChange={setDecimal}
          value={decimal}
        />
        <CoordinateField
          direction="lat"
          format="DDM"
          fullWidth
          onChange={handleDdmChange}
          spacing={1}
          value={ddm}
        />
        <CoordinateField
          direction="lat"
          format="DMS"
          fullWidth
          onChange={handleDmsChange}
          spacing={1}
          value={dms}
        />
      </Stack>
    </Demo>
  );
}
