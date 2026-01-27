import IconStatus from "@forest-ui/components/IconStatus";
import BatteryFullIcon from "@mui/icons-material/BatteryFull";
import Stack from "@mui/material/Stack";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <Stack
        gap={1}
        sx={{
          width: "400px",
        }}
      >
        <IconStatus
          heading="State"
          caption="Not disabled"
          icon={<BatteryFullIcon />}
          color="success"
        />
        <IconStatus
          heading="State"
          caption="Disabled"
          icon={<BatteryFullIcon />}
          color="success"
          disabled
        />
      </Stack>
    </Demo>
  );
}
