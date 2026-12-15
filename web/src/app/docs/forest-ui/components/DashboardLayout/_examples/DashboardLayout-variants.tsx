"use client";

import DashboardLayout from "@forest/ui/components/DashboardLayout";
import type {
  DashboardMiniLabel,
  DashboardVariant,
} from "@forest/ui/contexts/dashboardContext";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import ConstructionIcon from "@mui/icons-material/Construction";
import DeveloperBoardIcon from "@mui/icons-material/DeveloperBoard";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import KeyboardCommandKeyIcon from "@mui/icons-material/KeyboardCommandKey";
import SensorsIcon from "@mui/icons-material/Sensors";
import TableViewIcon from "@mui/icons-material/TableView";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

const navigation: LayoutNavigation = [
  { kind: "header", title: "Status" },
  { title: "Boards", href: "/status/boards", icon: <AccountTreeIcon /> },
  { title: "Actions", href: "/status/actions", icon: <ConstructionIcon /> },
  { kind: "header", title: "Config" },
  { title: "Rules", href: "/config/rules", icon: <TableViewIcon /> },
  { title: "Sensors", href: "/config/sensors", icon: <SensorsIcon /> },
  {
    title: "Embedded",
    href: "/config/embedded",
    icon: <DeveloperBoardIcon />,
  },
  { kind: "header", title: "Instruct" },
  {
    title: "Command",
    href: "/instruct/command",
    icon: <KeyboardCommandKeyIcon />,
  },
  { title: "Retrieve", href: "/instruct/retrieve", icon: <FileCopyIcon /> },
];

export default function App() {
  const [pathname, setPathname] = useState("/config/rules");
  const [variant, setVariant] = useState<DashboardVariant>("rail");
  const [miniLabel, setMiniLabel] = useState<DashboardMiniLabel>("below");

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
        appHeader="underlap"
        branding={{ title: "Devices", homeUrl: "/" }}
        navigation={navigation}
        sidebarMiniLabel={miniLabel}
        sx={{ height: "600px" }}
        variant={variant}
      >
        <Box sx={{ p: 3 }}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={2}>
              <ToggleButtonGroup
                aria-label="Variant"
                exclusive
                onChange={(_, value: DashboardVariant | null) => {
                  if (value) setVariant(value);
                }}
                size="small"
                value={variant}
              >
                <ToggleButton value="standard">Standard</ToggleButton>
                <ToggleButton value="rail">Rail</ToggleButton>
              </ToggleButtonGroup>
              <ToggleButtonGroup
                aria-label="Mini rail titles"
                exclusive
                onChange={(_, value: DashboardMiniLabel | null) => {
                  if (value) setMiniLabel(value);
                }}
                size="small"
                value={miniLabel}
              >
                <ToggleButton value="below">Titles below</ToggleButton>
                <ToggleButton value="tooltip">Tooltips</ToggleButton>
              </ToggleButtonGroup>
              <Typography color="text.secondary">
                Collapse the sidebar to the mini rail to compare its titles.
              </Typography>
            </Stack>
          </Paper>
        </Box>
      </DashboardLayout>
    </RouterProvider>
  );
}
