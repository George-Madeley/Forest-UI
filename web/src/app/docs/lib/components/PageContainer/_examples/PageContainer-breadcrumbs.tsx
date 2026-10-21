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
    title: "Workspace",
    href: "/workspace",
    match: "exact",
    children: [
      {
        title: "Projects",
        href: "/workspace/projects",
        match: "exact",
        children: [
          {
            title: "Design System",
            href: "/workspace/projects/design-system",
            match: "exact",
            children: [
              {
                title: "Components",
                href: "/workspace/projects/design-system/components",
                match: "exact",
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
    <RouterProvider router={router}>
      <Stack spacing={2} sx={{ p: 2, width: "100%" }}>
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

        <PageContainer
          breadcrumbLimit={3}
          hideIcons
          maxWidth={false}
          navigation={navigation}
          sx={{ height: "700px", width: "100%" }}
        >
          <Typography>
            The breadcrumb row collapses leading items when the number of
            breadcrumbs exceeds <code>breadcrumbLimit</code>.
          </Typography>
        </PageContainer>
      </Stack>
    </RouterProvider>
  );
}
