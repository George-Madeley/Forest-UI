"use client";
import LoadingStatus from "@forest/ui/components/LoadingStatus";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import { useEffect, useState } from "react";

export default function App() {
  const [determinate, setDeterminate] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!determinate) return;
    const timer = setInterval(() => setValue((v) => (v + 7) % 107), 400);
    return () => clearInterval(timer);
  }, [determinate]);

  return (
    <Stack spacing={2} sx={{ alignItems: "center", width: "100%" }}>
      <FormControlLabel
        control={
          <Switch
            checked={determinate}
            onChange={(event) => setDeterminate(event.target.checked)}
          />
        }
        label="Determinate"
      />
      <LoadingStatus
        message={determinate ? "Downloading the map tiles" : undefined}
        title={determinate ? "Downloading" : "Loading"}
        value={determinate ? value : undefined}
      />
    </Stack>
  );
}
