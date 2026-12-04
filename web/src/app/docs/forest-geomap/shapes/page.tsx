import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapShapesNavItem } from "./item";

export const metadata = pageMetadata(geoMapShapesNavItem);

export default function Page() {
  return <Content />;
}
