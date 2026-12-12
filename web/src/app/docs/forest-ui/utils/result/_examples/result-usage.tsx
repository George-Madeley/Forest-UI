"use client";
import { attempt, isOk, type Result } from "@forest/ui/utils/result";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useState } from "react";

export default function App() {
  const [json, setJson] = useState('{ "cameraId": 1 }');
  const [result, setResult] = useState<Result<unknown> | null>(null);

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <TextField
        label="JSON"
        onChange={(event) => setJson(event.target.value)}
        value={json}
      />
      <Button
        onClick={async () => setResult(await attempt(() => JSON.parse(json)))}
        variant="contained"
      >
        Parse
      </Button>
      {result &&
        (isOk(result) ? (
          <Alert severity="success">ok: {JSON.stringify(result.value)}</Alert>
        ) : (
          <Alert severity="error">error: {String(result.error)}</Alert>
        ))}
    </Stack>
  );
}
