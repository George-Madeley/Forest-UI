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
          caption="small"
          color="success"
          heading="Size"
          icon={<BatteryFullIcon />}
          size="small"
        />
        <IconStatus
          caption="undefined"
          color="success"
          heading="Size"
          icon={<BatteryFullIcon />}
        />
        <IconStatus
          caption="medium"
          color="success"
          heading="Size"
          icon={<BatteryFullIcon />}
          size="medium"
        />
      </Stack>
    </Demo>
  );
}
