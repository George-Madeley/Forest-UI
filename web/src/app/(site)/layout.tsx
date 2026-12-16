import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { PropsWithChildren } from "react";

import SiteFooter from "~/components/site/SiteFooter";
import SiteNavBar from "~/components/site/SiteNavBar";

/**
 * Layout of the pages about the repository rather than a library, such as the
 * contributing guide and the changelog.
 */
export default function Layout({ children }: PropsWithChildren) {
  return (
    <Container>
      <Stack sx={{ gap: 8 }}>
        <SiteNavBar />
        {children}
        <SiteFooter />
      </Stack>
    </Container>
  );
}
