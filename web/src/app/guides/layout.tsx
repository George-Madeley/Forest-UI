import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import type { Metadata } from "next";
import { PropsWithChildren } from "react";

import GuideShell from "~/components/guides/GuideShell";
import SiteDottedBackground from "~/components/site/SiteDottedBackground";
import SiteFooter from "~/components/site/SiteFooter";
import SiteNavBar from "~/components/site/SiteNavBar";
import { getEditablePages } from "~/utils/editablePages";

export const metadata: Metadata = {
  title: { default: "Guides", template: "%s | Forest-UI Guides" },
  description:
    "Guides to web development with Forest UI: where to learn, the libraries we use, and how to set up and structure a frontend.",
};

/**
 * Layout of the web development guides, apart from the docs dashboards.
 */
export default function Layout({ children }: PropsWithChildren) {
  return (
    <SiteDottedBackground pathname="/guides">
      <Container maxWidth="xl">
        <Stack sx={{ gap: 6 }}>
          <SiteNavBar />
          <GuideShell editablePages={getEditablePages()}>{children}</GuideShell>
          <SiteFooter />
        </Stack>
      </Container>
    </SiteDottedBackground>
  );
}
