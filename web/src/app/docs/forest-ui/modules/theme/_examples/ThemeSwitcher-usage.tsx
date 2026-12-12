"use client";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function App() {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <Typography>Toggle the theme of this site:</Typography>
      <ThemeSwitcher />
    </Stack>
  );
}
