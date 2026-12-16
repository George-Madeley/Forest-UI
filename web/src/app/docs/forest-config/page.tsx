import type { Route } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { NavigationItemExt } from "~/types/global";

import { configPresetItems } from "./item";

const presetsSection: NavigationItemExt<Route> = {
  href: "/docs/forest-config",
  title: "Presets",
  children: configPresetItems,
};

export default function Page() {
  return <ContentsSection section={presetsSection} />;
}
