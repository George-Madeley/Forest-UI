import type { Route } from "next";

import ContentsSection from "~/components/ContentsSection";
import { NavigationItemExt } from "~/types/global";

import { configGuideItems } from "./item";

const guidesSection: NavigationItemExt<Route> = {
  href: "/docs/forest-config",
  title: "Guides",
  children: configGuideItems,
};

export default function Page() {
  return <ContentsSection section={guidesSection} />;
}
