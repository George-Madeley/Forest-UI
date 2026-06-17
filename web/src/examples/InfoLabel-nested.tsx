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
          info={<Typography>This has 0 nesting</Typography>}
          label="Nested level 0"
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>This has 1 nesting</Typography>}
          label="Nested level 1"
          nested={1}
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>This has 1 nesting</Typography>}
          label="Nested level 2"
          nested={2}
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>This has 1 nesting</Typography>}
          label="Nested level 3"
          nested={3}
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
