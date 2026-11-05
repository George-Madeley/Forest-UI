"use client";

import useActivePage from "@forest/ui/hooks/useActivePage";
import AppProvider from "@forest/ui/providers/AppProvider/AppProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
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

function ActivePageContent() {
  const activePage = useActivePage(navigation);

  return (
    <Stack spacing={2}>
      <Typography variant="h5">
        {activePage ? activePage.title : "No matching page"}
      </Typography>
      <Typography color="text.secondary">
        {activePage
          ? `Current route: ${activePage.href}`
          : "The current pathname does not match an item in the navigation tree."}
      </Typography>
      <Typography variant="body2">
        Breadcrumb items: {activePage?.breadcrumbs.length ?? 0}
      </Typography>
    </Stack>
  );
}

function NavigationControls({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate: (pathname: string) => void;
}) {
  return (
    <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
      {["/", "/settings", "/settings/profile", "/settings/team"].map(
        (route) => (
          <Button
            key={route}
            onClick={() => onNavigate(route)}
            variant={pathname === route ? "contained" : "outlined"}
          >
            {route}
          </Button>
        )
      )}
    </Stack>
  );
}

export default function App() {
  const [pathname, setPathname] = useState("/");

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
        <Typography variant="h4">Active page</Typography>
        <NavigationControls onNavigate={setPathname} pathname={pathname} />
        <ActivePageContent />
      </Stack>
    </AppProvider>
  );
}
