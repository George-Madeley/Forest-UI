"use client";

import DashboardLayout, {
  type DashboardLayoutPlacement,
} from "@forest/ui/components/DashboardLayout";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";
import Box from "@mui/material/Box";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useId, useMemo, useState } from "react";

const navigation: LayoutNavigation = [
  { title: "Overview", href: "/", match: "exact", icon: <DashboardIcon /> },
  { title: "Settings", href: "/settings", icon: <SettingsIcon /> },
];

function Placement({
  label,
  value,
  onChange,
}: {
  label: string;
  value: DashboardLayoutPlacement;
  onChange: (value: DashboardLayoutPlacement) => void;
}) {
  const labelId = useId();
  return (
    <Stack spacing={0.5}>
      <Typography id={labelId} variant="subtitle2">
        {label}
      </Typography>
      <ToggleButtonGroup
        aria-labelledby={labelId}
        exclusive
        onChange={(_, next: DashboardLayoutPlacement | null) => {
          if (next) onChange(next);
        }}
        size="small"
        value={value}
      >
        <ToggleButton value="overlap">Overlap</ToggleButton>
        <ToggleButton value="underlap">Underlap</ToggleButton>
        <ToggleButton value="hidden">Hidden</ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
}

export default function App() {
  const [pathname, setPathname] = useState("/");
  const [collapsed, setCollapsed] = useState(false);
  const [appHeader, setAppHeader] =
    useState<DashboardLayoutPlacement>("overlap");
  const [appFooter, setAppFooter] =
    useState<DashboardLayoutPlacement>("overlap");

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
        appFooter={appFooter}
        appHeader={appHeader}
        branding={{ title: "Fleet", homeUrl: "/" }}
        navigation={navigation}
        onSidebarCollapsedChange={setCollapsed}
        sidebarCollapsed={collapsed}
        slots={{
          appFooter: (
            <Typography
              color="text.secondary"
              component="p"
              sx={{ px: 3, py: 1 }}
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
          <Stack
            direction="row"
            spacing={3}
            sx={{ mt: 2, flexWrap: "wrap" }}
            useFlexGap
          >
            <Placement
              label="App header"
              onChange={setAppHeader}
              value={appHeader}
            />
            <Placement
              label="App footer"
              onChange={setAppFooter}
              value={appFooter}
            />
          </Stack>
        </Box>
      </DashboardLayout>
    </RouterProvider>
  );
}
