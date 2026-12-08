"use client";
import AuthGuard from "@forest/ui/components/AuthGuard";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import { Router } from "@forest/ui/types/router";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

const states = {
  checking: undefined,
  signedIn: true,
  signedOut: false,
};

export default function App() {
  const [state, setState] = useState<keyof typeof states>("checking");
  const [redirect, setRedirect] = useState<string | null>(null);

  // A stand-in router at /devices?page=2 that records where it is sent.
  const router = useMemo<Router>(
    () => ({
      pathname: "/devices",
      searchParams: new URLSearchParams("page=2"),
      navigate: (url) => setRedirect(String(url)),
    }),
    []
  );

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 420 }}>
      <ToggleButtonGroup
        aria-label="Sign-in state"
        exclusive
        onChange={(_, value: keyof typeof states | null) => {
          if (value) {
            setState(value);
            setRedirect(null);
          }
        }}
        size="small"
        value={state}
      >
        <ToggleButton value="checking">Checking</ToggleButton>
        <ToggleButton value="signedIn">Signed in</ToggleButton>
        <ToggleButton value="signedOut">Signed out</ToggleButton>
      </ToggleButtonGroup>
      <Paper
        sx={{ display: "grid", placeItems: "center", height: 120 }}
        variant="outlined"
      >
        <RouterProvider router={router}>
          <AuthGuard
            fallback={<CircularProgress aria-label="Checking sign-in" />}
            isAuthenticated={states[state]}
          >
            <Typography variant="h6">Devices, page 2</Typography>
          </AuthGuard>
        </RouterProvider>
      </Paper>
      {redirect && (
        <Alert severity="info">
          Redirected to <code>{redirect}</code>
        </Alert>
      )}
    </Stack>
  );
}
