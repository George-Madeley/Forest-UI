"use client";

import PageContainer from "@forest/ui/components/PageContainer";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import AddIcon from "@mui/icons-material/Add";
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
    title: "Projects",
    href: "/projects",
    match: "exact",
  },
];

export default function App() {
  const [pathname, setPathname] = useState("/projects");
  const [createdProjects, setCreatedProjects] = useState(0);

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
            onClick={() => setPathname("/projects")}
            variant={pathname === "/projects" ? "contained" : "outlined"}
          >
            Projects
          </Button>
        </Stack>

        <PageContainer
          maxWidth={false}
          navigation={navigation}
          slots={{
            toolbar: (
              <Button
                onClick={() => setCreatedProjects((count) => count + 1)}
                startIcon={<AddIcon />}
                variant="contained"
              >
                New project
              </Button>
            ),
          }}
          sx={{ height: "700px", width: "100%" }}
        >
          <Stack spacing={2}>
            <Typography>
              Use <code>slots.toolbar</code> to render page-level actions next
              to the title.
            </Typography>

            <Typography color="text.secondary">
              Projects created in this example: {createdProjects}
            </Typography>
          </Stack>
        </PageContainer>
      </Stack>
    </RouterProvider>
  );
}
