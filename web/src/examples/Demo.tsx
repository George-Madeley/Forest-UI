import { PropsWithChildren } from "react";

import CssBaseline from "@mui/material/CssBaseline";
import Stack from "@mui/material/Stack";
import { ThemeProvider } from "@mui/material/styles";

import theme from "./theme";
import DarkModeToggle from "./DarkModeToggle";

/**
 * Demo component for the code examples. Provides the MUI theme and CSS baseline
 */
export default function Demo(props: PropsWithChildren) {
  return (
    <ThemeProvider theme={theme} defaultMode="dark">
      <CssBaseline />
      <Stack
        justifyContent="center"
        alignItems="center"
        sx={{
          position: "relative",
          width: "100%",
          height: "100dvh",
        }}
      >
        <DarkModeToggle sx={{ position: "absolute", top: 0, right: 0 }} />
        {props.children}
      </Stack>
    </ThemeProvider>
  );
}
