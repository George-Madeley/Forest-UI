import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapOverviewNavItem } from "./item";

export const metadata = pageMetadata(geoMapOverviewNavItem);

export default function Page() {
  return <Content />;
}
