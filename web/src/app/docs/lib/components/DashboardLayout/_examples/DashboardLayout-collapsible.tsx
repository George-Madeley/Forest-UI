"use client";

import DashboardLayout from "@forest/ui/components/DashboardLayout";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import DashboardIcon from "@mui/icons-material/Dashboard";
import DnsIcon from "@mui/icons-material/Dns";
import GroupsIcon from "@mui/icons-material/Groups";
import SettingsIcon from "@mui/icons-material/Settings";
import StorefrontIcon from "@mui/icons-material/Storefront";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

const navigation: LayoutNavigation = [
  {
    title: "Overview",
    href: "/",
    match: "exact",
    icon: <DashboardIcon />,
  },
  {
    title: "Projects",
    href: "/projects",
    match: "prefix",
    icon: <AccountTreeIcon />,
    children: [
      {
        title: "Design System",
        href: "/projects/design-system",
        icon: <DnsIcon />,
      },
      {
        title: "Marketing",
        href: "/projects/marketing",
        icon: <StorefrontIcon />,
      },
    ],
  },
  {
    title: "Settings",
    href: "/settings",
    match: "prefix",
    icon: <SettingsIcon />,
    children: [
      {
        title: "Team",
        href: "/settings/team",
        icon: <GroupsIcon />,
      },
      {
        title: "Billing",
        href: "/settings/billing",
        icon: <AccountBalanceIcon />,
      },
    ],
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
    <RouterProvider router={router}>
      <DashboardLayout
        branding={{ title: "Analytics", homeUrl: "/" }}
        defaultSidebarCollapsed={false}
        navigation={navigation}
        sx={{
          height: "700px",
        }}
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
    </RouterProvider>
  );
}
