"use client";

import useActivePage from "@forest/ui/hooks/useActivePage";
import AppProvider from "@forest/ui/providers/AppProvider/AppProvider";
import type { Navigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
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
    kind: "header",
    title: "Workspace",
  },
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

function BreadcrumbDisplay() {
  const activePage = useActivePage(navigation);

  if (!activePage) {
    return (
      <Typography color="text.secondary">
        No navigation item matches the current pathname.
      </Typography>
    );
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5">{activePage.title}</Typography>

      <Breadcrumbs aria-label="breadcrumb">
        {activePage.breadcrumbs.map((item, index) => {
          const isActive = index === activePage.breadcrumbs.length - 1;

          return isActive ? (
            <Typography color="text.primary" key={item.href}>
              {item.title}
            </Typography>
          ) : (
            <Link
              component="button"
              key={item.href}
              onClick={() => {
                window.history.pushState({}, "", item.href);
                window.dispatchEvent(new PopStateEvent("popstate"));
              }}
              underline="hover"
            >
              {item.title}
            </Link>
          );
        })}
      </Breadcrumbs>

      <Typography color="text.secondary" variant="body2">
        Active route: {activePage.href}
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
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h4">Breadcrumbs</Typography>

        <Stack direction="row" spacing={1}>
          <Button onClick={() => setPathname("/")} variant="outlined">
            Dashboard
          </Button>
          <Button
            onClick={() => setPathname("/settings/profile")}
            variant="outlined"
          >
            Profile
          </Button>
          <Button
            onClick={() => setPathname("/settings/team")}
            variant="outlined"
          >
            Team
          </Button>
        </Stack>

        <BreadcrumbDisplay />
      </Stack>
    </AppProvider>
  );
}
