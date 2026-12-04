import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapInstallationNavItem } from "./item";

export const metadata = pageMetadata(geoMapInstallationNavItem);

export default function Page() {
  return <Content />;
}
