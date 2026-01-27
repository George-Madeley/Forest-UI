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
          heading="Position"
          caption="start"
          icon={<BatteryFullIcon />}
          color="success"
          iconPosition="start"
        />
        <IconStatus
          heading="Position"
          caption="center"
          icon={<BatteryFullIcon />}
          color="success"
          iconPosition="center"
        />
        <IconStatus
          heading="Position"
          caption="end"
          icon={<BatteryFullIcon />}
          color="success"
          iconPosition="end"
        />
        <IconStatus
          heading="Position"
          caption="center (fixed)"
          icon={<BatteryFullIcon />}
          color="success"
          iconPosition="center"
          size="medium"
        />
      </Stack>
    </Demo>
  );
}
