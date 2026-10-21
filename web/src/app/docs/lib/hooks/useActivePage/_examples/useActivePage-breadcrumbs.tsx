"use client";

import useActivePage from "@forest/ui/hooks/useActivePage";
import useRouter from "@forest/ui/hooks/useRouter";
import AppProvider from "@forest/ui/providers/AppProvider/AppProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import { getItemTitle } from "@forest/ui/utils/navigation";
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

const navigation: LayoutNavigation = [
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

function BreadcrumbDisplay() {
  const activePage = useActivePage(navigation);
  const { pathname } = useRouter();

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
              {getItemTitle(item, pathname)}
            </Typography>
          ) : (
            <Link
              color="inherit"
              component="button"
              key={item.href}
              onClick={() => {
                window.history.pushState({}, "", item.href);
                window.dispatchEvent(new PopStateEvent("popstate"));
              }}
              underline="hover"
            >
              {getItemTitle(item, pathname)}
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
          {["/", "/settings/profile", "/settings/team"].map((route, index) => (
            <Button
              key={index}
              onClick={() => setPathname(route)}
              variant={pathname === route ? "contained" : "outlined"}
            >
              {route}
            </Button>
          ))}
        </Stack>

        <BreadcrumbDisplay />
      </Stack>
    </AppProvider>
  );
}
