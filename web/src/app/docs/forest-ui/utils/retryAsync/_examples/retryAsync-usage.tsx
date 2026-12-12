"use client";
import retryAsync, { exponentialBackoff } from "@forest/ui/utils/retryAsync";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [failures, setFailures] = useState(2);
  const [log, setLog] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  const run = async () => {
    setRunning(true);
    setLog([]);
    let attempt = 0;
    const fetchStatus = async () => {
      attempt++;
      const failed = attempt <= failures;
      setLog((lines) => [
        ...lines,
        `Attempt ${attempt}: ${failed ? "failed" : "succeeded"}`,
      ]);
      if (failed) throw new Error("Device unreachable");
      return "online";
    };
    try {
      const status = await retryAsync(fetchStatus, {
        retries: 3,
        delay: exponentialBackoff({ initial: 250, jitter: false }),
      });
      setLog((lines) => [...lines, `Resolved: ${status}`]);
    } catch (error) {
      setLog((lines) => [...lines, `Rejected: ${String(error)}`]);
    } finally {
      setRunning(false);
    }
  };

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <TextField
        helperText="retries: 3, delays of 250 ms then 500 ms"
        label="Failures before success"
        onChange={(event) => setFailures(Number(event.target.value))}
        slotProps={{ htmlInput: { min: 0, max: 5 } }}
        type="number"
        value={failures}
      />
      <Button disabled={running} onClick={run} variant="contained">
        Fetch status
      </Button>
      <Stack aria-live="polite" role="log">
        {log.map((line, index) => (
          <Typography key={index} sx={{ fontFamily: "monospace" }}>
            {line}
          </Typography>
        ))}
      </Stack>
    </Stack>
  );
}
