"use client";

import DashboardLayout from "@forest/ui/components/DashboardLayout";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

const navigation: LayoutNavigation = [
  {
    title: "Dashboard",
    href: "/",
    match: "exact",
    icon: <DashboardIcon />,
  },
  {
    title: "Users",
    href: "/users",
    match: "prefix",
    icon: <PersonIcon />,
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
    <RouterProvider router={router}>
      <DashboardLayout
        branding={{
          title: "Northstar",
          homeUrl: "/",
          logo: <AutoAwesomeIcon />,
        }}
        navigation={navigation}
        sx={{
          height: "700px",
        }}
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
    </RouterProvider>
  );
}
