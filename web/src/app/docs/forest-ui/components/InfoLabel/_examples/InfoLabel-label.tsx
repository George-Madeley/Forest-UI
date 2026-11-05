"use client";
import InfoLabel from "@forest/ui/components/InfoLabel";
import TextField from "@mui/material/TextField";

export default function App() {
  return (
    <InfoLabel info="This is the info message" label="Name">
      <TextField fullWidth placeholder="placeholder" />
    </InfoLabel>
  );
}
