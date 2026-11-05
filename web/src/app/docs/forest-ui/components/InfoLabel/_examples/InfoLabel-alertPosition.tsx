"use client";
import InfoLabel from "@forest/ui/components/InfoLabel";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

export default function App() {
  return (
    <Stack spacing={1}>
      <InfoLabel
        info={<Typography>This Alert will appear above</Typography>}
        label="Alert"
      >
        <TextField fullWidth placeholder="placeholder" />
      </InfoLabel>
      <InfoLabel
        info={<Typography>This Alert will appear below</Typography>}
        label="Alert"
        slotProps={{
          alert: {
            position: "below",
          },
        }}
      >
        <TextField fullWidth placeholder="placeholder" />
      </InfoLabel>
    </Stack>
  );
}
