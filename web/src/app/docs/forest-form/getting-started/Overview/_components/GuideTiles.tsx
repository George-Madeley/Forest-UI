import { Route } from "next";

import ContentsGrid from "~/components/contents/ContentsGrid";
import { NavigationItemExt } from "~/types/global";

import { formGuideItems } from "../../../item";
import { formInstallationNavItem } from "../../Installation/item";

const tiles: NavigationItemExt<Route>[] = [
  formInstallationNavItem,
  ...formGuideItems,
];

export default function GuideTiles() {
  return <ContentsGrid items={tiles} />;
}
