import type { Route } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { NavigationItemExt } from "~/types/global";

import { geoMapGuideItems } from "./item";

const guidesSection: NavigationItemExt<Route> = {
  href: "/docs/forest-geomap",
  title: "Guides",
  children: geoMapGuideItems,
};

export default function Page() {
  return <ContentsSection section={guidesSection} />;
}
