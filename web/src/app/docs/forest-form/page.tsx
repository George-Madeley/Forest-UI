import type { Route } from "next";

import ContentsSection from "~/components/ContentsSection";
import { NavigationItemExt } from "~/types/global";

import { formGuideItems } from "./item";

const guidesSection: NavigationItemExt<Route> = {
  href: "/docs/forest-form",
  title: "Guides",
  children: formGuideItems,
};

export default function Page() {
  return <ContentsSection section={guidesSection} />;
}
