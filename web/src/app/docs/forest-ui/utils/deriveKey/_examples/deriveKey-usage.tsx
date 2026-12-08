"use client";
import { deriveKey } from "@forest/ui/utils/deriveKey";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useEffect, useRef, useState } from "react";

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

export default function App() {
  const [password, setPassword] = useState("correct horse battery staple");
  const [salt, setSalt] = useState("device-1234");
  const [iterations, setIterations] = useState(210000);
  const [result, setResult] = useState<{ key: string; ms: number } | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [secure, setSecure] = useState(true);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => {
    setSecure(window.isSecureContext);
    return () => controller.current?.abort();
  }, []);

  async function derive() {
    controller.current = new AbortController();
    setRunning(true);
    setError(null);
    const start = performance.now();
    try {
      const key = await deriveKey({
        password,
        salt,
        iterations,
        keyLength: 32,
        signal: controller.current.signal,
      });
      setResult({ key: toHex(key), ms: Math.round(performance.now() - start) });
    } catch (reason) {
      setResult(null);
      setError(String(reason));
    } finally {
      setRunning(false);
    }
  }

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: "600px" }}>
      <TextField
        label="Password"
        onChange={(event) => setPassword(event.target.value)}
        size="small"
        value={password}
      />
      <Stack direction="row" spacing={2}>
        <TextField
          fullWidth
          label="Salt"
          onChange={(event) => setSalt(event.target.value)}
          size="small"
          value={salt}
        />
        <TextField
          label="Iterations"
          onChange={(event) => setIterations(Number(event.target.value))}
          size="small"
          type="number"
          value={iterations}
        />
      </Stack>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Button disabled={running} onClick={derive} variant="contained">
          Derive key
        </Button>
        <Button
          disabled={!running}
          onClick={() => controller.current?.abort("Cancelled")}
        >
          Cancel
        </Button>
        {running && <CircularProgress size={24} />}
      </Stack>
      <Typography color="text.secondary" variant="body2">
        {secure
          ? "This page is a secure context, so the worker uses Web Crypto."
          : "This page isn't a secure context, so the worker uses the TypeScript implementation."}
      </Typography>
      {result && (
        <Typography
          component="code"
          sx={{ fontFamily: "monospace", overflowWrap: "anywhere" }}
        >
          {result.key} ({result.ms} ms)
        </Typography>
      )}
      {error && <Alert severity="warning">{error}</Alert>}
    </Stack>
  );
}
