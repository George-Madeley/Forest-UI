import CssBaseline from "@mui/material/CssBaseline";
import Stack from "@mui/material/Stack";
import { ThemeProvider } from "@mui/material/styles";
import { PropsWithChildren } from "react";

import DarkModeToggle from "./DarkModeToggle";
import theme from "./theme";

/**
 * Demo component for the code examples. Provides the MUI theme and CSS baseline
 */
export default function Demo(props: PropsWithChildren) {
  return (
    <ThemeProvider defaultMode="dark" theme={theme}>
      <CssBaseline />
      <Stack
        sx={{
          alignItems: "center",
          justifyContent: "safe center",
          position: "relative",
          width: "100%",
          height: "100dvh",
          px: 5,
        }}
      >
        <DarkModeToggle sx={{ position: "fixed", top: 0, right: 0 }} />
        {props.children}
      </Stack>
    </ThemeProvider>
  );
}
