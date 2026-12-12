"use client";
import ResponsiveButton from "@forest/ui/components/ResponsiveButton";
import DownloadIcon from "@mui/icons-material/Download";
import SaveIcon from "@mui/icons-material/Save";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack direction="row" spacing={1}>
      <ResponsiveButton
        breakpoint="sm"
        icon={<DownloadIcon />}
        neutral
        title="Export"
        variant="outlined"
      />
      <ResponsiveButton
        breakpoint="sm"
        icon={<SaveIcon />}
        title="Save"
        variant="contained"
      />
    </Stack>
  );
}
