"use client";
import RemoteIcon, { RemoteIconCache } from "@forest/ui/components/RemoteIcon";
import Stack from "@mui/material/Stack";

const iconCache: RemoteIconCache = new Map();

export default function App() {
  return (
    <Stack direction="row" spacing={2}>
      <RemoteIcon cache={iconCache} url="/images/remote-icon/star.svg" />
      <RemoteIcon cache={iconCache} url="/images/remote-icon/home.svg" />
      <RemoteIcon cache={iconCache} url="/images/remote-icon/donut.svg" />
    </Stack>
  );
}
