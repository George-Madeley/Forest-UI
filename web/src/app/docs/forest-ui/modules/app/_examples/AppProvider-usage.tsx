"use client";
import AppProvider from "@forest/ui/providers/AppProvider/AppProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { createTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";

const theme = createTheme({
  cssVariables: { colorSchemeSelector: "data-forest-color-scheme" },
  colorSchemes: {
    light: {},
    dark: {},
  },
});

function AppContent() {
  return (
    <Stack spacing={2} sx={{ p: 3 }}>
      <Typography variant="h4">Application content</Typography>
      <Typography>
        AppProvider supplies the MUI theme and application-level context.
      </Typography>
      <Button variant="contained">Example action</Button>
    </Stack>
  );
}

export default function App() {
  return (
    <AppProvider theme={theme}>
      <AppContent />
    </AppProvider>
  );
}
