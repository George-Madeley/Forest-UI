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
          size="small"
          label={<code>size=small</code>}
          info={<Typography>This will always be small</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
        <InfoLabel
          size="medium"
          label={<code>size=medium</code>}
          info={<Typography>This will always be medium</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
        <InfoLabel
          label={<code>size=undefined</code>}
          info={
            <Typography>
              This will adapt its size based on the size of the screen
            </Typography>
          }
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
