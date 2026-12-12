"use client";
import appThemeContext from "@forest/ui/contexts/appThemeContext";
import Typography from "@mui/material/Typography";
import { useContext } from "react";

function ThemeStatus() {
  const appTheme = useContext(appThemeContext);

  if (!appTheme) return <Typography>No AppThemeProvider above.</Typography>;
  return (
    <Typography>
      {appTheme.isDualTheme
        ? "Light and dark schemes available."
        : "One colour scheme only."}
    </Typography>
  );
}

export default function App() {
  return <ThemeStatus />;
}
