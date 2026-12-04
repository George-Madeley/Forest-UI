import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapControlsNavItem } from "./item";

export const metadata = pageMetadata(geoMapControlsNavItem);

export default function Page() {
  return <Content />;
}
