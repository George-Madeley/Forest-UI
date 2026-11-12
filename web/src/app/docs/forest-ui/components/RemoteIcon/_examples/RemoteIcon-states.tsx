"use client";
import RemoteIcon from "@forest/ui/components/RemoteIcon";
import BrokenImageIcon from "@mui/icons-material/BrokenImage";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack direction="row" spacing={2}>
      <RemoteIcon
        fallback={<BrokenImageIcon color="error" />}
        loading={<CircularProgress size={24} />}
        url="/images/remote-icon/home.svg"
      />
      <RemoteIcon
        fallback={<BrokenImageIcon color="error" />}
        loading={<CircularProgress size={24} />}
        url="/images/remote-icon/missing.svg"
      />
    </Stack>
  );
}
