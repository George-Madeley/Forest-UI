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
    title: "Dashboard",
    href: "/",
    match: "exact",
  },
  {
    title: "Workspace",
    href: "/workspace",
    match: "prefix",
    defaultExpanded: true,
    children: [
      {
        title: "Projects",
        href: "/workspace/projects",
        defaultExpanded: true,
        children: [
          {
            title: "Delivery",
            href: "/workspace/projects/delivery",
          },
          {
            title: "Design System",
            href: "/workspace/projects/design-system",
          },
        ],
      },
      {
        title: "Reports",
        href: "/workspace/reports",
      },
    ],
  },
  {
    title: "Settings",
    href: "/settings",
    match: "prefix",
    children: [
      {
        title: "Profile",
        href: "/settings/profile",
      },
      {
        title: "Preferences",
        href: "/settings/preferences",
      },
    ],
  },
];

export default function App() {
  const [pathname, setPathname] = useState("/workspace/projects/design-system");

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
        branding={{ title: "Workspace", homeUrl: "/" }}
        navigation={navigation}
      >
        <Box sx={{ p: 3 }}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={1}>
              <Typography variant="h4">Nested navigation</Typography>
              <Typography color="text.secondary">
                This example shows nested navigation with default expansion and
                active-page detection across multiple hierarchy levels.
              </Typography>
            </Stack>
          </Paper>
        </Box>
      </DashboardLayout>
    </AppProvider>
  );
}
