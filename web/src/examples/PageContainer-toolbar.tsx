"use client";

import PageContainer from "@forest/ui/components/PageContainer/PageContainer";
import AppProvider from "@forest/ui/providers/AppProvider/AppProvider";
import type { Navigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import AddIcon from "@mui/icons-material/Add";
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
    title: "Projects",
    href: "/projects",
    match: "prefix",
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
            onClick={() => setPathname("/projects")}
            variant={pathname === "/projects" ? "contained" : "outlined"}
          >
            Projects
          </Button>
        </Stack>

        <PageContainer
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
    </AppProvider>
  );
}
