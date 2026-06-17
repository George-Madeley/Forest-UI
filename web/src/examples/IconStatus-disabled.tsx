import IconStatus from "@forest/ui/components/IconStatus";
import BatteryFullIcon from "@mui/icons-material/BatteryFull";
import Stack from "@mui/material/Stack";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <Stack
        spacing={1}
        sx={{
          width: "400px",
        }}
      >
        <IconStatus
          caption="Not disabled"
          color="success"
          heading="State"
          icon={<BatteryFullIcon />}
        />
        <IconStatus
          caption="Disabled"
          color="success"
          disabled
          heading="State"
          icon={<BatteryFullIcon />}
        />
      </Stack>
    </Demo>
  );
}
