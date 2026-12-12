"use client";
import {
  formatMacAddress,
  formatSerial,
  toTitleCase,
} from "@forest/ui/utils/strings";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("aa-bb-cc dd ee ff");
  const results = {
    "formatMacAddress(input)": formatMacAddress(input),
    'formatSerial(input, { groupSize: 4, separator: "-" })': formatSerial(
      input,
      { groupSize: 4, separator: "-" }
    ),
    "toTitleCase(input)": toTitleCase(input),
  };

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 480 }}>
      <TextField
        label="input"
        onChange={(event) => setInput(event.target.value)}
        value={input}
      />
      {Object.entries(results).map(([call, result]) => (
        <Typography key={call} sx={{ fontFamily: "monospace" }}>
          {call}: &quot;{result}&quot;
        </Typography>
      ))}
    </Stack>
  );
}
