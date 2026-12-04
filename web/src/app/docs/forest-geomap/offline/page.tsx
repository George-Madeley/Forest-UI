import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapOfflineNavItem } from "./item";

export const metadata = pageMetadata(geoMapOfflineNavItem);

export default function Page() {
  return <Content />;
}
