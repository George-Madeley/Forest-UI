"use client";
import ErrorStatus from "@forest/ui/components/ErrorStatus";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useState } from "react";

const codes = [401, 403, 404, 500, 502, 503];

export default function App() {
  const [code, setCode] = useState(404);

  return (
    <Stack spacing={2} sx={{ alignItems: "center", width: "100%" }}>
      <ToggleButtonGroup
        aria-label="Status code"
        exclusive
        onChange={(_, value: number | null) => value && setCode(value)}
        size="small"
        value={code}
      >
        {codes.map((value) => (
          <ToggleButton key={value} value={value}>
            {value}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <ErrorStatus code={code} />
    </Stack>
  );
}
