"use client";

import PageContainer from "@forest/ui/components/PageContainer";
import { NavigationPageItem } from "@forest/ui/types/navigation";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";
import { usePathname } from "next/navigation";
import { PropsWithChildren, useState } from "react";

import { findGuide, guideFlatNavigation } from "~/app/guides/item";
import Footer from "~/components/layout/Footer";
import MobileToc from "~/components/layout/MobileToc";
import Toc from "~/components/layout/Toc";
import { guideTracks } from "~/constants/links";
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

const guidesCrumb: NavigationPageItem<string> = {
  title: "Guides",
  href: "/guides",
};

interface GuidesShellProps extends PropsWithChildren {
  /** Routes written in MDX, which get an edit link and a copy button. */
  editablePages: string[];
}

/**
 * The guides' reading layout: the tracks on the left, the page with its title
 * and breadcrumbs, and its table of contents on the right. Below `md` the
 * tracks move into a drawer, and below `lg` the table of contents moves above
 * the page. The guides' index page is wide, so it gets neither.
 */
export default function GuidesShell({
  editablePages,
  children,
}: GuidesShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (pathname === "/guides") return children;

  const guide = findGuide(pathname);
  const track =
    guide?.track ?? guideTracks.find((item) => item.href === pathname);
  const title = guide ? String(guide.article.title) : track?.title;
  const breadcrumbs = guide
    ? [guidesCrumb, { title: guide.track.title, href: guide.track.href }]
    : [guidesCrumb];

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
          <PageContainer
            breadcrumbs={breadcrumbs}
            disableGutters
            hideTitleIcon
            maxWidth={false}
            navigation={[]}
            slots={{
              toolbar: (
                <Button
                  onClick={() => setDrawerOpen(true)}
                  startIcon={<MenuBookIcon />}
                  sx={{ display: { md: "none" } }}
                  variant="outlined"
                >
                  All guides
                </Button>
              ),
            }}
            title={title}
          >
            <MobileToc breakpoint="lg" />
            {children}
            <Footer
              completable={Boolean(guide?.track.ordered)}
              editable={editablePages.includes(pathname)}
              flatNavigation={guideFlatNavigation}
              hideBranding
            />
          </PageContainer>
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
