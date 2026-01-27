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
          label="Nested level 0"
          info={<Typography>This has 0 nesting</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
        <InfoLabel
          nested={1}
          label="Nested level 1"
          info={<Typography>This has 1 nesting</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
        <InfoLabel
          nested={2}
          label="Nested level 2"
          info={<Typography>This has 1 nesting</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
        <InfoLabel
          nested={3}
          label="Nested level 3"
          info={<Typography>This has 1 nesting</Typography>}
        >
          <TextField placeholder="placeholder" fullWidth />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
