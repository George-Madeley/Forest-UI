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
          heading="Icon Size"
          caption="1"
          icon={<BatteryFullIcon />}
          color="success"
          iconSize={1}
        />
        <IconStatus
          heading="Icon Size"
          caption="2"
          icon={<BatteryFullIcon />}
          color="success"
          iconSize={2}
        />
        <IconStatus
          heading="Icon Size"
          caption="3"
          icon={<BatteryFullIcon />}
          color="success"
          iconSize={3}
        />
        <IconStatus
          heading="Icon Size"
          caption="4"
          icon={<BatteryFullIcon />}
          color="success"
          iconSize={4}
        />
      </Stack>
    </Demo>
  );
}
