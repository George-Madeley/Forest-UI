"use client";
import IconStatus from "@forest/ui/components/IconStatus";
import SensorsIcon from "@mui/icons-material/Sensors";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack sx={{ width: "400px" }}>
      <IconStatus
        caption={["Last seen 5 minutes ago", "Battery 80%", "Firmware 2.4.1"]}
        color="success"
        heading="Sensor 01"
        icon={<SensorsIcon />}
      />
    </Stack>
  );
}
