"use client";

import DashboardLayout from "@forest/ui/components/DashboardLayout/DashboardLayout";
import AppProvider from "@forest/ui/providers/AppProvider/AppProvider";
import type { Navigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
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
    title: "Overview",
    href: "/",
    match: "exact",
  },
  {
    title: "Projects",
    href: "/projects",
    match: "prefix",
    children: [
      {
        title: "Design System",
        href: "/projects/design-system",
      },
      {
        title: "Marketing",
        href: "/projects/marketing",
      },
    ],
  },
  {
    title: "Settings",
    href: "/settings",
    match: "prefix",
    children: [
      {
        title: "Team",
        href: "/settings/team",
      },
      {
        title: "Billing",
        href: "/settings/billing",
      },
    ],
  },
];

export default function App() {
  const [pathname, setPathname] = useState("/projects/design-system");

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
          title: "Acme",
          homeUrl: "/",
        }}
        navigation={navigation}
      >
        <Box sx={{ p: 3 }}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={1}>
              <Typography variant="h4">Current page</Typography>
              <Typography variant="body1">
                Active route: <strong>{pathname}</strong>
              </Typography>
              <Typography color="text.secondary">
                The dashboard shell automatically resolves the active page and
                renders the relevant section within the layout.
              </Typography>
            </Stack>
          </Paper>
        </Box>
      </DashboardLayout>
    </AppProvider>
  );
}
