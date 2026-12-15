"use client";

import PageContainer, {
  PageContainerProps,
} from "@forest/ui/components/PageContainer";
import ScrollToTop from "@forest/ui/components/ScrollToTop";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import { usePathname } from "next/navigation";
import { useRef } from "react";

import TocProvider from "~/providers/TocProvider";
import { RouteNavigationMap } from "~/utils/flattenNavigation";

import Wave from "../Wave";
import Footer from "./Footer";
import MobileToc from "./MobileToc";
import RecentChanges from "./RecentChanges";
import Toc from "./Toc";

interface DocumentContainerProps<
  TRoute extends string,
> extends PageContainerProps<TRoute> {
  routeNavigationMap?: RouteNavigationMap<TRoute>;
  /**
   * Routes whose source is MDX, which get an "Edit this page" link.
   */
  editablePages?: string[];
}

export default function DocumentContainer<TRoute extends string>({
  children,
  editablePages,
  routeNavigationMap,
  ...pageContainerProps
}: DocumentContainerProps<TRoute>) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement | null>(null);
  return (
    <TocProvider key={pathname} rootRef={rootRef}>
      <Grid container direction="row" sx={{ flex: 1, overflow: "hidden" }}>
        <Grid
          component="section"
          ref={rootRef}
          size="grow"
          sx={{
            overflow: "auto",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <PageContainer {...pageContainerProps}>
            <Box sx={{ pb: 2 }}>
              <Wave />
            </Box>
            <MobileToc />
            <Box sx={{ flex: 1 }}>
              {children}
              <RecentChanges />
            </Box>
            <Footer
              editable={editablePages?.includes(pathname)}
              flatNavigation={routeNavigationMap}
            />
          </PageContainer>
        </Grid>
        <Divider flexItem orientation="vertical" />
        <Grid
          size="auto"
          sx={{
            display: { xs: "none", md: "flex" },
            width: 250,
            height: "100%",
            backgroundColor: (theme) => theme.vars?.palette.background.paper,
          }}
        >
          <Toc />
        </Grid>
      </Grid>
      <ScrollToTop target={rootRef} />
    </TocProvider>
  );
}
