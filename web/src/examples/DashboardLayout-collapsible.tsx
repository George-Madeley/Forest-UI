"use client";

import DashboardLayout from "@forest/ui/components/DashboardLayout/DashboardLayout";
import AppProvider from "@forest/ui/providers/AppProvider/AppProvider";
import type { Navigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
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
    title: "Reports",
    href: "/reports",
    match: "prefix",
    children: [
      {
        title: "Performance",
        href: "/reports/performance",
      },
      {
        title: "Revenue",
        href: "/reports/revenue",
      },
    ],
  },
  {
    title: "Team",
    href: "/team",
    match: "exact",
  },
];

export default function App() {
  const [pathname, setPathname] = useState("/reports/performance");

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
        branding={{ title: "Analytics", homeUrl: "/" }}
        defaultSidebarCollapsed={false}
        navigation={navigation}
      >
        <Box sx={{ p: 3 }}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Typography variant="h4">Collapsible sidebar</Typography>

              <Stack direction="row" spacing={1}>
                <Button
                  onClick={() => setPathname("/")}
                  variant={pathname === "/" ? "contained" : "outlined"}
                >
                  Dashboard
                </Button>

                <Button
                  onClick={() => setPathname("/reports/performance")}
                  variant={
                    pathname === "/reports/performance"
                      ? "contained"
                      : "outlined"
                  }
                >
                  Performance
                </Button>

                <Button
                  onClick={() => setPathname("/team")}
                  variant={pathname === "/team" ? "contained" : "outlined"}
                >
                  Team
                </Button>
              </Stack>

              <Typography color="text.secondary">
                On desktop, the drawer can be toggled between the full-width
                expanded layout and the mini rail state using the menu button in
                the app bar.
              </Typography>
            </Stack>
          </Paper>
        </Box>
      </DashboardLayout>
    </AppProvider>
  );
}
