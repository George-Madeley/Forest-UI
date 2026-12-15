import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { PropsWithChildren } from "react";

import MobileToc from "~/components/layout/MobileToc";
import Toc from "~/components/layout/Toc";
import TocProvider from "~/providers/TocProvider";

/**
 * A page with its table of contents. A template, unlike the layout, remounts
 * on navigation, so each page starts with an empty table of contents.
 */
export default function Template({ children }: PropsWithChildren) {
  return (
    <TocProvider>
      <Stack direction="row" sx={{ gap: 4, alignItems: "flex-start" }}>
        <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
          <MobileToc />
          {children}
        </Box>
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            position: "sticky",
            top: 16,
            maxHeight: "calc(100vh - 32px)",
            borderRadius: 1,
            overflow: "hidden",
          }}
        >
          <Toc />
        </Box>
      </Stack>
    </TocProvider>
  );
}
