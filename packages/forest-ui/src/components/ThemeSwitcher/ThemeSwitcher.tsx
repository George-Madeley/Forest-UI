"use client";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

import useAppTheme from "../../hooks/useAppTheme";
import useSsr from "../../hooks/useSsr";

export default function ThemeSwitcher() {
  const isSsr = useSsr();

  const { themeMode, setThemeMode, isDualTheme } = useAppTheme();

  const toggleMode = () => {
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return isDualTheme ? (
    <Tooltip
      enterDelay={1000}
      title={
        isSsr
          ? "Switch mode"
          : `${themeMode === "dark" ? "Light" : "Dark"} mode`
      }
    >
      <div>
        <IconButton color="primary" onClick={toggleMode}>
          {isSsr || themeMode !== "dark" ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
      </div>
    </Tooltip>
  ) : null;
}
