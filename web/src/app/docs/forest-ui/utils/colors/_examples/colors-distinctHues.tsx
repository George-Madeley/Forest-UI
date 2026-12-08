"use client";
import { distinctHues, hueColor } from "@forest/ui/utils/colors";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useMemo, useState } from "react";

export default function App() {
  const [text, setText] = useState("gateway, camera-1, camera-2, sensor");
  const hues = useMemo(
    () =>
      distinctHues(
        text
          .split(",")
          .map((device) => device.trim())
          .filter(Boolean)
      ),
    [text]
  );

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: "600px" }}>
      <TextField
        helperText="Comma-separated device IDs"
        label="Devices"
        onChange={(event) => setText(event.target.value)}
        size="small"
        value={text}
      />
      <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
        {[...hues].map(([device, hue]) => (
          <Chip
            key={device}
            label={`${device}: ${hue}°`}
            sx={{ bgcolor: hueColor(hue), color: "common.white" }}
          />
        ))}
      </Stack>
    </Stack>
  );
}
