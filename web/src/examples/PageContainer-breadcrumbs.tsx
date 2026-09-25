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
    title: "Workspace",
    href: "/workspace",
    match: "prefix",
    children: [
      {
        title: "Projects",
        href: "/workspace/projects",
        match: "prefix",
        children: [
          {
            title: "Design System",
            href: "/workspace/projects/design-system",
            match: "prefix",
            children: [
              {
                title: "Components",
                href: "/workspace/projects/design-system/components",
                match: "prefix",
                children: [
                  {
                    title: "PageContainer",
                    href: "/workspace/projects/design-system/components/page-container",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

const routes = [
  "/",
  "/workspace",
  "/workspace/projects",
  "/workspace/projects/design-system",
  "/workspace/projects/design-system/components",
  "/workspace/projects/design-system/components/page-container",
];

export default function App() {
  const [pathname, setPathname] = useState(
    "/workspace/projects/design-system/components/page-container"
  );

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
        <Typography color="text.secondary" variant="body2">
          Select a route to see breadcrumb collapsing in action.
        </Typography>

        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          {routes.map((route) => (
            <Button
              key={route}
              onClick={() => setPathname(route)}
              size="small"
              variant={pathname === route ? "contained" : "outlined"}
            >
              {route === "/" ? "Dashboard" : route.split("/").at(-1)}
            </Button>
          ))}
        </Stack>

        <PageContainer breadcrumbLimit={3} hideIcons navigation={navigation}>
          <Typography>
            The breadcrumb row collapses leading items when the number of
            breadcrumbs exceeds <code>breadcrumbLimit</code>.
          </Typography>
        </PageContainer>
      </Stack>
    </AppProvider>
  );
}
