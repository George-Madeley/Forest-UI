import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { PropsWithChildren } from "react";

import Footer from "../_components/Footer";
import SiteNavbar from "../_components/SiteNavbar";

/**
 * Layout of the pages about the repository rather than a library, such as the
 * contributing guide and the changelog.
 */
export default function Layout({ children }: PropsWithChildren) {
  return (
    <Container>
      <Stack sx={{ gap: 8 }}>
        <SiteNavbar />
        {children}
        <Footer />
      </Stack>
    </Container>
  );
}
