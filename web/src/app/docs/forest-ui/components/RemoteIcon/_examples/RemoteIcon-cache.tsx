"use client";
import RemoteIcon, { RemoteIconCache } from "@forest/ui/components/RemoteIcon";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useMemo, useState } from "react";

export default function App() {
  const iconCache = useMemo<RemoteIconCache>(() => new Map(), []);
  const [count, setCount] = useState(1);

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
        {Array.from({ length: count }, (_, i) => (
          <RemoteIcon
            cache={iconCache}
            key={i}
            url="/images/remote-icon/star.svg"
          />
        ))}
      </Stack>
      <Button onClick={() => setCount((c) => c + 1)} variant="outlined">
        Add icon
      </Button>
    </Stack>
  );
}
