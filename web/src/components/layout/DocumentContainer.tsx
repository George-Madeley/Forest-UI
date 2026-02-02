"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import { PageContainer } from "@toolpad/core/PageContainer";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";

import TocProvider from "~/providers/TocProvider";
import { RouteNavigationMap } from "~/utils/flattenNavigation";

import Wave from "../Wave";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import Toc from "./Toc";

interface DocumentContainerProps extends PropsWithChildren {
  routeNavigationMap: RouteNavigationMap;
}

export default function DocumentContainer(props: DocumentContainerProps) {
  const pathname = usePathname();
  return (
    <TocProvider key={pathname}>
      <Grid container direction="row" sx={{ flex: 1, overflow: "hidden" }}>
        <Grid
          component="section"
          size="grow"
          sx={{ overflow: "auto", height: "100%" }}
        >
          <PageContainer>
            <Box sx={{ pb: 2 }}>
              <Wave />
            </Box>
            <Box sx={{ flex: 1 }}>{props.children}</Box>
            <Footer flatNavigation={props.routeNavigationMap} />
          </PageContainer>
        </Grid>
        <Divider flexItem orientation="vertical" />
        <Grid
          size="auto"
          sx={{
            display: { xs: "none", md: "flex" },
            width: 250,
            px: 2,
            py: 3,
            height: "100%",
            backgroundColor: (theme) => theme.vars?.palette.background.paper,
          }}
        >
          <Toc />
        </Grid>
      </Grid>
      <ScrollToTop />
    </TocProvider>
  );
}
