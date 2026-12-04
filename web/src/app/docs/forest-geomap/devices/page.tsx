import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapDevicesNavItem } from "./item";

export const metadata = pageMetadata(geoMapDevicesNavItem);

export default function Page() {
  return <Content />;
}
