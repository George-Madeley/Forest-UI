"use client";

import DashboardLayout, {
  type DashboardLayoutPlacement,
} from "@forest/ui/components/DashboardLayout";
import type { DashboardVariant } from "@forest/ui/contexts/dashboardContext";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import SensorsIcon from "@mui/icons-material/Sensors";
import TableViewIcon from "@mui/icons-material/TableView";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { ReactNode, useId, useMemo, useState } from "react";

const navigation: LayoutNavigation = [
  { kind: "header", title: "Status" },
  { title: "Boards", href: "/status/boards", icon: <AccountTreeIcon /> },
  { kind: "header", title: "Config" },
  { title: "Rules", href: "/config/rules", icon: <TableViewIcon /> },
  { title: "Sensors", href: "/config/sensors", icon: <SensorsIcon /> },
];

function Choice<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: ReactNode }[];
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
        onChange={(_, next: T | null) => {
          if (next) onChange(next);
        }}
        size="small"
        value={value}
      >
        {options.map((option) => (
          <ToggleButton key={option.value} value={option.value}>
            {option.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Stack>
  );
}

const placements: { value: DashboardLayoutPlacement; label: string }[] = [
  { value: "overlap", label: "Overlap" },
  { value: "underlap", label: "Underlap" },
  { value: "hidden", label: "Hidden" },
];

export default function App() {
  const [pathname, setPathname] = useState("/config/rules");
  const [variant, setVariant] = useState<DashboardVariant>("rail");
  const [appHeader, setAppHeader] =
    useState<DashboardLayoutPlacement>("underlap");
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
        branding={{ title: "Devices", homeUrl: "/" }}
        navigation={navigation}
        slots={{
          appFooter: (
            <Typography
              color="text.secondary"
              component="p"
              sx={{ px: 3, py: 1 }}
              variant="caption"
            >
              Devices 2.1.0
            </Typography>
          ),
        }}
        sx={{ height: "500px" }}
        variant={variant}
      >
        <Box sx={{ p: 3 }}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Choice
                label="Variant"
                onChange={setVariant}
                options={[
                  { value: "standard", label: "Standard" },
                  { value: "rail", label: "Rail" },
                ]}
                value={variant}
              />
              <Choice
                label="App header"
                onChange={setAppHeader}
                options={placements}
                value={appHeader}
              />
              <Choice
                label="App footer"
                onChange={setAppFooter}
                options={placements}
                value={appFooter}
              />
            </Stack>
          </Paper>
        </Box>
      </DashboardLayout>
    </RouterProvider>
  );
}
