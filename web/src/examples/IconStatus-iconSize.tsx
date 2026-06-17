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
          caption="1"
          color="success"
          heading="Icon Size"
          icon={<BatteryFullIcon />}
          iconSize={1}
        />
        <IconStatus
          caption="2"
          color="success"
          heading="Icon Size"
          icon={<BatteryFullIcon />}
          iconSize={2}
        />
        <IconStatus
          caption="3"
          color="success"
          heading="Icon Size"
          icon={<BatteryFullIcon />}
          iconSize={3}
        />
        <IconStatus
          caption="4"
          color="success"
          heading="Icon Size"
          icon={<BatteryFullIcon />}
          iconSize={4}
        />
      </Stack>
    </Demo>
  );
}
