"use client";

import DashboardLayout from "@forest/ui/components/DashboardLayout/DashboardLayout";
import AppProvider from "@forest/ui/providers/AppProvider/AppProvider";
import type { Navigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { createTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

const theme = createTheme({
  colorSchemes: {
    light: {},
    dark: {},
  },
});

const navigation: Navigation = [
  {
    title: "Dashboard",
    href: "/",
    match: "exact",
  },
  {
    title: "Users",
    href: "/users",
    match: "prefix",
  },
];

export default function App() {
  const [pathname, setPathname] = useState("/users");

  const router = useMemo<Router>(
    () => ({
      pathname,
      searchParams: new URLSearchParams(),
      navigate: (url) => {
        setPathname(String(url));
      },
    }),
    [pathname]
  );

  return (
    <AppProvider router={router} theme={theme}>
      <DashboardLayout
        branding={{
          title: "Northstar",
          homeUrl: "/",
          logo: (
            <Avatar
              alt="Northstar"
              sx={{
                width: 32,
                height: 32,
                fontSize: 12,
                bgcolor: "primary.main",
              }}
            >
              N
            </Avatar>
          ),
        }}
        navigation={navigation}
      >
        <Box sx={{ p: 3 }}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={1}>
              <Typography variant="h4">Custom branding</Typography>
              <Typography color="text.secondary">
                The title and logo are rendered inside the top app bar and link
                back to the configured home URL.
              </Typography>
            </Stack>
          </Paper>
        </Box>
      </DashboardLayout>
    </AppProvider>
  );
}
