"use client";
import {
  clamp,
  formatBitrate,
  formatBytes,
  toFixedDown,
  withUnits,
} from "@forest/ui/utils/numbers";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("1536000.789");
  const value = Number(input) || 0;
  const results = {
    "formatBytes(value)": formatBytes(value),
    "formatBytes(value, { binary: true })": formatBytes(value, {
      binary: true,
    }),
    "formatBitrate(value)": formatBitrate(value),
    "toFixedDown(value, 2)": toFixedDown(value, 2),
    "clamp(value, 0, 100)": clamp(value, 0, 100),
    'withUnits({ val: value, unit: "m", fixed: 1 })': withUnits({
      val: value,
      unit: "m",
      fixed: 1,
    }),
  };

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 480 }}>
      <TextField
        label="value"
        onChange={(event) => setInput(event.target.value)}
        type="number"
        value={input}
      />
      {Object.entries(results).map(([call, result]) => (
        <Typography key={call} sx={{ fontFamily: "monospace" }}>
          {call}: {result}
        </Typography>
      ))}
    </Stack>
  );
}
