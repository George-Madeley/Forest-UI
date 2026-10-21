"use client";

import PageContainer from "@forest/ui/components/PageContainer";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

type Route =
  | "/devices"
  | "/devices/:deviceId"
  | "/devices/:deviceId/logs/:logId";

const navigation: LayoutNavigation<Route> = [
  {
    title: "Devices",
    href: "/devices",
    match: "exact",
    children: [
      {
        title: ({ deviceId }) => `Device ${deviceId}`,
        href: "/devices/:deviceId",
        children: [
          {
            title: ({ deviceId, logId }) => `Log #${logId} (${deviceId})`,
            href: "/devices/:deviceId/logs/:logId",
          },
        ],
      },
    ],
  },
];

const pathnames = [
  "/devices",
  "/devices/sensor-01",
  "/devices/sensor-01/logs/128",
  "/devices/pump%20A/logs/7",
];

export default function App() {
  const [pathname, setPathname] = useState("/devices/sensor-01/logs/128");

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
      <Stack spacing={2} sx={{ p: 2, width: "100%" }}>
        <Typography color="text.secondary" variant="body2">
          Select a pathname to see dynamic breadcrumbs and titles resolved.
        </Typography>

        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          {pathnames.map((path) => (
            <Button
              key={path}
              onClick={() => setPathname(path)}
              size="small"
              sx={{ textTransform: "none" }}
              variant={pathname === path ? "contained" : "outlined"}
            >
              {path}
            </Button>
          ))}
        </Stack>

        <PageContainer
          hideIcons
          maxWidth={false}
          navigation={navigation}
          sx={{ height: "400px", width: "100%" }}
        >
          <Typography>
            Current pathname: <code>{pathname}</code>
          </Typography>
        </PageContainer>
      </Stack>
    </RouterProvider>
  );
}
