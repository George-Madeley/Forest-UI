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
          info={<Typography>This will always be small</Typography>}
          label={<code>size=small</code>}
          size="small"
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>This will always be medium</Typography>}
          label={<code>size=medium</code>}
          size="medium"
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={
            <Typography>
              This will adapt its size based on the size of the screen
            </Typography>
          }
          label={<code>size=undefined</code>}
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
