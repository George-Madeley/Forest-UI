"use client";
import { randomUuid } from "@forest/ui/utils/random";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [uuids, setUuids] = useState<string[]>([]);

  return (
    <Stack spacing={1} sx={{ alignItems: "center" }}>
      <Button
        onClick={() => setUuids((list) => [randomUuid(), ...list].slice(0, 5))}
        variant="contained"
      >
        Generate UUID
      </Button>
      {uuids.map((uuid) => (
        <Typography key={uuid} sx={{ fontFamily: "monospace" }}>
          {uuid}
        </Typography>
      ))}
    </Stack>
  );
}
