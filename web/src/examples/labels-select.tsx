import createFormatLabel from "@forest/ui/utils/labels";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import Demo from "./Demo";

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
    replacements: [
      { search: "Heavytruck", replacement: "Heavy Truck" },
      { search: "Mpv", replacement: "MPV" },
      { search: "Suv", replacement: "SUV" },
    ],
    overwrites: {
      [VehicleType.VEHICLE_TYPE_MPV]: "MPV",
      [VehicleType.VEHICLE_TYPE_SUV]: "SUV",
    },
  })
);

export default function App() {
  const [vehicleType, setVehicleType] = useState<VehicleType>(
    VehicleType.VEHICLE_TYPE_UNSPECIFIED
  );

  return (
    <Demo>
      <Stack spacing={1}>
        <Typography>
          Selected Vehicle Type: {vehicleTypeLabels[vehicleType].label}
        </Typography>
        <Select
          fullWidth
          onChange={(event) => setVehicleType(event.target.value)}
          value={vehicleType}
        >
          {vehicleTypeLabels.map(({ label, value, key }) => (
            <MenuItem
              disabled={value === VehicleType.VEHICLE_TYPE_UNSPECIFIED}
              key={key}
              value={value}
            >
              {label}
            </MenuItem>
          ))}
        </Select>
      </Stack>
    </Demo>
  );
}
