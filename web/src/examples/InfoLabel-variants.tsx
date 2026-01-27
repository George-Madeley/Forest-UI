import InfoLabel from "@forest-ui/components/InfoLabel";
import NotiProvider from "@forest-ui/providers/NotiProvider";
import TextField from "@mui/material/TextField";

import Demo from "./Demo";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function App() {
  return (
    <Demo>
      <Stack gap={1}>
        <InfoLabel
          label="Alert"
          variant="alert"
          info={<Typography>This is the Alert variant</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
        <InfoLabel
          label="Tooltip"
          variant="tooltip"
          info={<Typography>This is the Tooltip variant</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
        <NotiProvider>
          <InfoLabel
            label="Noti"
            variant="noti"
            info={<Typography>This is the Noti variant</Typography>}
          >
            <TextField placeholder="placeholder" fullWidth />
          </InfoLabel>
        </NotiProvider>
      </Stack>
    </Demo>
  );
}
