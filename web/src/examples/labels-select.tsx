import createFormatLabel from "@forest-ui/utils/labels";

import Demo from "./Demo";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

const { getEnumLabel } = createFormatLabel();

const VehicleType = {
  VEHICLE_TYPE_UNSPECIFIED: 0,
  VEHICLE_TYPE_BUS: 1,
  VEHICLE_TYPE_CAMPERVAN: 2,
  VEHICLE_TYPE_CONVERTIBLE: 3,
  VEHICLE_TYPE_COUPE: 4,
  VEHICLE_TYPE_HATCHBACK: 5,
  VEHICLE_TYPE_HEAVYTRUCK: 6,
  VEHICLE_TYPE_MOTORCYCLE: 7,
  VEHICLE_TYPE_MPV: 8,
  VEHICLE_TYPE_PICKUP: 9,
  VEHICLE_TYPE_SEDAN: 10,
  VEHICLE_TYPE_SUV: 11,
  VEHICLE_TYPE_VAN: 12,
} as const;

export type VehicleType = (typeof VehicleType)[keyof typeof VehicleType];

const vehicleTypeLabels = Object.values(
  getEnumLabel(VehicleType, {
    remove: ["VEHICLE_TYPE_"],
    overwrites: [
      { search: "Heavytruck", replacement: "Heavy Truck" },
      { search: "Mpv", replacement: "MPV" },
      { search: "Suv", replacement: "SUV" },
    ],
  })
);

export default function App() {
  const [vehicleType, setVehicleType] = useState<VehicleType>(
    VehicleType.VEHICLE_TYPE_UNSPECIFIED
  );

  return (
    <Demo>
      <Stack gap={1} sx={{ height: "100%" }}>
        <Typography>
          Selected Vehicle Type: {vehicleTypeLabels[vehicleType].label}
        </Typography>
        <Select
          fullWidth
          value={vehicleType}
          onChange={(event) => setVehicleType(event.target.value)}
        >
          {vehicleTypeLabels.map(({ label, value, key }) => (
            <MenuItem
              key={key}
              value={value}
              disabled={value === VehicleType.VEHICLE_TYPE_UNSPECIFIED}
            >
              {label}
            </MenuItem>
          ))}
        </Select>
      </Stack>
    </Demo>
  );
}
