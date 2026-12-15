import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import type { Metadata } from "next";
import { PropsWithChildren } from "react";

import GuidesShell from "~/components/guides/GuidesShell";
import { getEditablePages } from "~/utils/editablePages";

import Footer from "../_components/Footer";
import SiteNavbar from "../_components/SiteNavbar";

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
    <Container maxWidth="xl">
      <Stack sx={{ gap: 6 }}>
        <SiteNavbar />
        <GuidesShell editablePages={getEditablePages()}>{children}</GuidesShell>
        <Footer />
      </Stack>
    </Container>
  );
}
