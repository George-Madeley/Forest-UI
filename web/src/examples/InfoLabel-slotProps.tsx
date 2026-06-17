import InfoLabel from "@forest/ui/components/InfoLabel";
import NotiProvider from "@forest/ui/providers/NotiProvider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <Stack spacing={1}>
        <InfoLabel
          info={<Typography>This is the Alert variant</Typography>}
          label="Alert"
          slotProps={{
            alert: {
              variant: "filled",
            },
          }}
          variant="alert"
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>This is the Tooltip variant</Typography>}
          label="Tooltip"
          slotProps={{
            tooltip: {
              placement: "left",
            },
          }}
          variant="tooltip"
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <NotiProvider>
          <InfoLabel
            info={<Typography>This is the Noti variant</Typography>}
            label="Noti"
            slotProps={{
              noti: {
                anchorOrigin: {
                  vertical: "top",
                  horizontal: "right",
                },
              },
            }}
            variant="noti"
          >
            <TextField fullWidth placeholder="placeholder" />
          </InfoLabel>
        </NotiProvider>
      </Stack>
    </Demo>
  );
}
