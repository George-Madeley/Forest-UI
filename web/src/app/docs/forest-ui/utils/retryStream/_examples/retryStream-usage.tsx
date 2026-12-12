"use client";
import retryStream from "@forest/ui/utils/retryStream";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useEffect, useRef, useState } from "react";

/** Yields a reading every 500 ms and drops the connection after three. */
async function* readings(signal: AbortSignal) {
  for (let index = 1; ; index++) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (signal.aborted) return;
    if (index > 3) throw new Error("Connection lost");
    yield Math.round(Math.random() * 100);
  }
}

export default function App() {
  const controller = useRef<AbortController | null>(null);
  const [status, setStatus] = useState("stopped");
  const [reading, setReading] = useState<number | null>(null);

  useEffect(() => () => controller.current?.abort(), []);

  const start = () => {
    controller.current = new AbortController();
    void retryStream({
      open: readings,
      signal: controller.current.signal,
      onItem: setReading,
      onStatus: (next, error, attempt) =>
        setStatus(
          next === "retrying" ? `retrying #${attempt}: ${String(error)}` : next
        ),
      retryDelay: 1000,
    }).then(() => setStatus("stopped"));
  };

  const stop = () => {
    controller.current?.abort();
    controller.current = null;
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Button onClick={status === "stopped" ? start : stop} variant="contained">
        {status === "stopped" ? "Start" : "Stop"}
      </Button>
      <Typography role="status">Status: {status}</Typography>
      <Typography>Latest reading: {reading ?? "none"}</Typography>
    </Stack>
  );
}
