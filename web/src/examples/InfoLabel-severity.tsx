import InfoLabel from "@forest/ui/components/InfoLabel";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <Stack spacing={1}>
        <InfoLabel
          info={<Typography>This is the info severity</Typography>}
          label="Info"
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>This is the success severity</Typography>}
          label="Success"
          severity="success"
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>This is the warning severity</Typography>}
          label="Warning"
          severity="warning"
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>This is the error severity</Typography>}
          label="Error"
          severity="error"
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
