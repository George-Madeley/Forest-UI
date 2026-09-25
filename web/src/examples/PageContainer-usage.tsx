"use client";

import PageContainer from "@forest/ui/components/PageContainer/PageContainer";
import AppProvider from "@forest/ui/providers/AppProvider/AppProvider";
import type { Navigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import Button from "@mui/material/Button";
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
    title: "Settings",
    href: "/settings",
    match: "prefix",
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

function PageContent() {
  return (
    <Stack spacing={2}>
      <Typography>
        This content is rendered inside the <code>PageContainer</code> body.
      </Typography>

      <Typography color="text.secondary">
        The title and breadcrumbs are resolved from the current navigation
        pathname.
      </Typography>
    </Stack>
  );
}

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
    <AppProvider router={router} theme={theme}>
      <Stack spacing={2} sx={{ minHeight: "100vh", p: 2 }}>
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

        <PageContainer navigation={navigation}>
          <PageContent />
        </PageContainer>
      </Stack>
    </AppProvider>
  );
}
