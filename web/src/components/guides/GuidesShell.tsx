"use client";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";
import { usePathname } from "next/navigation";
import { PropsWithChildren, useState } from "react";

import MobileToc from "~/components/layout/MobileToc";
import Toc from "~/components/layout/Toc";
import TocProvider from "~/providers/TocProvider";

import GuidesNav from "./GuidesNav";

/** Style of the columns that stay in view beside the article. */
const stickySx = {
  position: "sticky",
  top: 16,
  maxHeight: "calc(100vh - 32px)",
  overflowY: "auto",
  flexShrink: 0,
} as const;

/**
 * The guides' reading layout: the tracks on the left, the article, and its
 * table of contents on the right. Below `md` the tracks move into a drawer,
 * and below `lg` the table of contents moves above the article. The guides'
 * index page is wide, so it gets neither.
 */
export default function GuidesShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (pathname === "/guides") return children;

  return (
    <TocProvider key={pathname}>
      <Stack direction="row" sx={{ gap: { md: 4, lg: 6 } }}>
        <Box
          component="aside"
          sx={{ ...stickySx, display: { xs: "none", md: "block" }, width: 260 }}
        >
          <GuidesNav />
        </Box>
        <Box component="main" sx={{ flex: 1, minWidth: 0, maxWidth: 820 }}>
          <Button
            onClick={() => setDrawerOpen(true)}
            startIcon={<MenuBookIcon />}
            sx={{ display: { md: "none" }, mb: 2 }}
            variant="outlined"
          >
            All guides
          </Button>
          <MobileToc breakpoint="lg" />
          {children}
        </Box>
        <Box sx={{ ...stickySx, display: { xs: "none", lg: "block" } }}>
          <Toc />
        </Box>
      </Stack>
      <Drawer
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        slotProps={{
          paper: { "aria-label": "Guides", sx: { width: 300, p: 1 } },
        }}
      >
        <GuidesNav onNavigate={() => setDrawerOpen(false)} />
      </Drawer>
    </TocProvider>
  );
}
