"use client";
import useStableValue, { stableKey } from "@forest/ui/hooks/useStableValue";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";

/** Stands in for a server subscription that acknowledges each new filter. */
function subscribe(filter: { cameraId: number }, onAck: () => void) {
  const timer = setTimeout(onAck, 100);
  return () => clearTimeout(timer);
}

export default function App() {
  const [cameraId, setCameraId] = useState(1);
  const [note, setNote] = useState("");
  const [subscriptions, setSubscriptions] = useState(0);
  const filter = useStableValue({ cameraId, live: true });

  useEffect(
    () => subscribe(filter, () => setSubscriptions((count) => count + 1)),
    [filter]
  );

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <TextField
        label="Camera"
        onChange={(event) => setCameraId(Number(event.target.value))}
        select
        value={cameraId}
      >
        {[1, 2, 3].map((id) => (
          <MenuItem key={id} value={id}>
            Camera {id}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        helperText="Re-renders on every key, without a new subscription"
        label="Note"
        onChange={(event) => setNote(event.target.value)}
        value={note}
      />
      <Typography>Filter: {stableKey(filter)}</Typography>
      <Typography>Subscriptions: {subscriptions}</Typography>
    </Stack>
  );
}
