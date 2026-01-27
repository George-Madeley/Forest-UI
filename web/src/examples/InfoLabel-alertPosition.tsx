import InfoLabel from "@forest-ui/components/InfoLabel";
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
          info={<Typography>This Alert will appear above</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
        <InfoLabel
          label="Alert"
          slotProps={{
            alert: {
              position: "below",
            },
          }}
          info={<Typography>This Alert will appear below</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
