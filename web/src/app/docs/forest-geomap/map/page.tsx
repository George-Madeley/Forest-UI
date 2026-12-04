import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapMapNavItem } from "./item";

export const metadata = pageMetadata(geoMapMapNavItem);

export default function Page() {
  return <Content />;
}
