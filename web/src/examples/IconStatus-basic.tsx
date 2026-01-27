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
          heading="Heading"
          caption="Success"
          icon={<BatteryFullIcon />}
          color="success"
        />
        <IconStatus
          heading="Heading"
          caption="Warning"
          icon={<BatteryFullIcon />}
          color="warning"
        />
        <IconStatus
          heading="Heading"
          caption="Error"
          icon={<BatteryFullIcon />}
          color="error"
        />
        <IconStatus
          heading="Heading"
          caption="Inactive"
          icon={<BatteryFullIcon />}
          color="disabled"
        />
      </Stack>
    </Demo>
  );
}
