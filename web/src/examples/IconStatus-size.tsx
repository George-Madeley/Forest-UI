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
          heading="Size"
          caption="small"
          icon={<BatteryFullIcon />}
          color="success"
          size="small"
        />
        <IconStatus
          heading="Size"
          caption="undefined"
          icon={<BatteryFullIcon />}
          color="success"
        />
        <IconStatus
          heading="Size"
          caption="medium"
          icon={<BatteryFullIcon />}
          color="success"
          size="medium"
        />
      </Stack>
    </Demo>
  );
}
