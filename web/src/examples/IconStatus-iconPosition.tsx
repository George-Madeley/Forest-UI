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
          caption="start"
          color="success"
          heading="Position"
          icon={<BatteryFullIcon />}
          iconPosition="start"
        />
        <IconStatus
          caption="center"
          color="success"
          heading="Position"
          icon={<BatteryFullIcon />}
          iconPosition="center"
        />
        <IconStatus
          caption="end"
          color="success"
          heading="Position"
          icon={<BatteryFullIcon />}
          iconPosition="end"
        />
        <IconStatus
          caption="center (fixed)"
          color="success"
          heading="Position"
          icon={<BatteryFullIcon />}
          iconPosition="center"
          size="medium"
        />
      </Stack>
    </Demo>
  );
}
