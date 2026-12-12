"use client";

import DashboardLayout from "@forest/ui/components/DashboardLayout";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";
import Box from "@mui/material/Box";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

const navigation: LayoutNavigation = [
  { title: "Overview", href: "/", match: "exact", icon: <DashboardIcon /> },
  { title: "Settings", href: "/settings", icon: <SettingsIcon /> },
];

export default function App() {
  const [pathname, setPathname] = useState("/");
  const [collapsed, setCollapsed] = useState(false);
  const [headerUnderlap, setHeaderUnderlap] = useState(false);
  const [footerUnderlap, setFooterUnderlap] = useState(false);

  const router = useMemo<Router>(
    () => ({
      pathname,
      searchParams: new URLSearchParams(),
      navigate: (url) => setPathname(String(url)),
    }),
    [pathname]
  );

  return (
    <RouterProvider router={router}>
      <DashboardLayout
        branding={{ title: "Fleet", homeUrl: "/" }}
        footerUnderlap={footerUnderlap}
        headerUnderlap={headerUnderlap}
        navigation={navigation}
        onSidebarCollapsedChange={setCollapsed}
        sidebarCollapsed={collapsed}
        slots={{
          footer: (
            <Typography
              color="text.secondary"
              sx={{ px: 3, py: 1, borderTop: 1, borderColor: "divider" }}
              variant="caption"
            >
              Fleet 2.1.0
            </Typography>
          ),
        }}
        sx={{ height: "500px" }}
      >
        <Box sx={{ p: 3, display: "flex", flexDirection: "column" }}>
          <FormControlLabel
            control={
              <Switch
                checked={collapsed}
                onChange={(event) => setCollapsed(event.target.checked)}
              />
            }
            label="Collapse the sidebar"
          />
          <FormControlLabel
            control={
              <Switch
                checked={headerUnderlap}
                onChange={(event) => setHeaderUnderlap(event.target.checked)}
              />
            }
            label="Underlap the header"
          />
          <FormControlLabel
            control={
              <Switch
                checked={footerUnderlap}
                onChange={(event) => setFooterUnderlap(event.target.checked)}
              />
            }
            label="Underlap the footer"
          />
        </Box>
      </DashboardLayout>
    </RouterProvider>
  );
}
