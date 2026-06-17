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
          caption="Success"
          color="success"
          heading="Heading"
          icon={<BatteryFullIcon />}
        />
        <IconStatus
          caption="Warning"
          color="warning"
          heading="Heading"
          icon={<BatteryFullIcon />}
        />
        <IconStatus
          caption="Error"
          color="error"
          heading="Heading"
          icon={<BatteryFullIcon />}
        />
        <IconStatus
          caption="Inactive"
          color="disabled"
          heading="Heading"
          icon={<BatteryFullIcon />}
        />
      </Stack>
    </Demo>
  );
}
