"use client";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import { useColorScheme } from "@mui/material/styles";
import { ReactNode } from "react";

export default function DarkModeToggle(
  props: Omit<IconButtonProps, "children" | "onClick">
) {
  const { mode, setMode } = useColorScheme();
  if (!mode) {
    return null;
  }

  const handleClick = () => {
    switch (mode) {
      case "dark":
        setMode("light");
        break;
      case "light":
        setMode("dark");
        break;
      case "system":
        setMode("dark");
        break;
    }
  };
  return (
    <IconButton onClick={handleClick} {...props}>
      {
        (
          {
            dark: <LightModeIcon />,
            light: <DarkModeIcon />,
            system: <DarkModeIcon />,
          } satisfies Record<typeof mode, ReactNode>
        )[mode]
      }
    </IconButton>
  );
}
