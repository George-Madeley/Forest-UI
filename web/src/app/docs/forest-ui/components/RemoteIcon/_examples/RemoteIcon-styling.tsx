"use client";
import RemoteIcon, { RemoteIconCache } from "@forest/ui/components/RemoteIcon";
import Stack from "@mui/material/Stack";

const iconCache: RemoteIconCache = new Map();

export default function App() {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      <RemoteIcon
        cache={iconCache}
        fontSize="small"
        url="/images/remote-icon/star.svg"
      />
      <RemoteIcon
        cache={iconCache}
        color="primary"
        url="/images/remote-icon/star.svg"
      />
      <RemoteIcon
        cache={iconCache}
        color="success"
        fontSize="large"
        url="/images/remote-icon/star.svg"
      />
      <RemoteIcon
        cache={iconCache}
        sx={{ color: "warning.main", fontSize: 48 }}
        url="/images/remote-icon/star.svg"
      />
    </Stack>
  );
}
