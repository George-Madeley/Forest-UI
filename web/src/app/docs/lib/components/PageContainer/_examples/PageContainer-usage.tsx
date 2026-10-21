"use client";

import PageContainer from "@forest/ui/components/PageContainer";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

const navigation: LayoutNavigation = [
  {
    title: "Dashboard",
    href: "/",
    match: "exact",
  },
  {
    title: "Settings",
    href: "/settings",
    match: "exact",
    children: [
      {
        title: "Profile",
        href: "/settings/profile",
      },
      {
        title: "Team",
        href: "/settings/team",
      },
    ],
  },
];

export default function App() {
  const [pathname, setPathname] = useState("/settings/team");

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
        <Stack direction="row" spacing={1}>
          <Button
            onClick={() => setPathname("/")}
            variant={pathname === "/" ? "contained" : "outlined"}
          >
            Dashboard
          </Button>

          <Button
            onClick={() => setPathname("/settings/profile")}
            variant={
              pathname === "/settings/profile" ? "contained" : "outlined"
            }
          >
            Profile
          </Button>

          <Button
            onClick={() => setPathname("/settings/team")}
            variant={pathname === "/settings/team" ? "contained" : "outlined"}
          >
            Team
          </Button>
        </Stack>

        <PageContainer
          maxWidth={false}
          navigation={navigation}
          sx={{ height: "700px", width: "100%" }}
        >
          <Stack spacing={2}>
            <Typography>
              This content is rendered inside the <code>PageContainer</code>{" "}
              body.
            </Typography>

            <Typography color="text.secondary">
              The title and breadcrumbs are resolved from the current navigation
              pathname.
            </Typography>
          </Stack>
        </PageContainer>
      </Stack>
    </RouterProvider>
  );
}
