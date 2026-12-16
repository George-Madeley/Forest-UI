import Stack from "@mui/material/Stack";
import type { Route } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { NavigationItemExt } from "~/types/global";

import { formFieldSections, formGuidePages } from "./item";

const guidesSection: NavigationItemExt<Route> = {
  href: "/docs/forest-form",
  title: "Guides",
  children: formGuidePages,
};

export default function Page() {
  return (
    <Stack spacing={6}>
      {[guidesSection, ...formFieldSections].map((section) => (
        <ContentsSection key={section.href} section={section} />
      ))}
    </Stack>
  );
}
