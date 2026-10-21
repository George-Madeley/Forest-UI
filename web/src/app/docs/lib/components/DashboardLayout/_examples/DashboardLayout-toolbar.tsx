"use client";

import DashboardLayout from "@forest/ui/components/DashboardLayout";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import AddIcon from "@mui/icons-material/Add";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BellIcon from "@mui/icons-material/Notifications";
import PersonIcon from "@mui/icons-material/Person";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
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
  const [pathname, setPathname] = useState("/messages");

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
        branding={{ title: "Inbox" }}
        navigation={navigation}
        slots={{
          toolbarActions: (
            <>
              <IconButton aria-label="notifications" color="inherit">
                <BellIcon />
              </IconButton>

              <Button
                color="primary"
                startIcon={<AddIcon />}
                variant="contained"
              >
                New message
              </Button>
            </>
          ),
        }}
        sx={{
          height: "700px",
        }}
      >
        <Box sx={{ p: 3 }}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={1}>
              <Typography variant="h4">Toolbar actions</Typography>
              <Typography color="text.secondary">
                Custom toolbar actions are rendered to the right of the app bar.
              </Typography>
            </Stack>
          </Paper>
        </Box>
      </DashboardLayout>
    </RouterProvider>
  );
}
