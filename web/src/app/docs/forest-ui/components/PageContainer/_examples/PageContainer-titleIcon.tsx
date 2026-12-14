"use client";

import PageContainer from "@forest/ui/components/PageContainer";
import RouterProvider from "@forest/ui/providers/RouterProvider";
import type { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Router } from "@forest/ui/types/router";
import FolderIcon from "@mui/icons-material/Folder";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

const navigation: LayoutNavigation = [
  {
    title: "Projects",
    href: "/projects",
    icon: <FolderIcon />,
    match: "exact",
    children: [{ title: "Website redesign", href: "/projects/website" }],
  },
];

export default function App() {
  const [pathname, setPathname] = useState("/projects/website");

  const router = useMemo<Router>(
    () => ({
      pathname,
      searchParams: new URLSearchParams(),
      navigate: (url) => setPathname(String(url)),
    }),
    [pathname]
  );

  return (
    <RouterProvider router={router}>
      <PageContainer
        backButton
        maxWidth={false}
        navigation={navigation}
        showTitleIcon
        sx={{ width: "100%", p: 2 }}
      >
        {pathname === "/projects" ? (
          <Button
            onClick={() => setPathname("/projects/website")}
            sx={{ alignSelf: "start" }}
          >
            Open Website redesign
          </Button>
        ) : (
          <Typography>
            The back button links to Projects, the page above this one.
          </Typography>
        )}
      </PageContainer>
    </RouterProvider>
  );
}
