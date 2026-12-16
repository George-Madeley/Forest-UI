import { Route } from "next";

import ContentsGrid from "~/components/contents/ContentsGrid";
import { NavigationItemExt } from "~/types/global";

import { geoMapGuideItems } from "../../../item";
import { geoMapInstallationNavItem } from "../../Installation/item";

const tiles: NavigationItemExt<Route>[] = [
  geoMapInstallationNavItem,
  ...geoMapGuideItems,
];

export default function GuideTiles() {
  return <ContentsGrid items={tiles} />;
}
