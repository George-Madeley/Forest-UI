import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { installationNavItem } from "./item";

export const metadata = pageMetadata(installationNavItem);

export default function Page() {
  return <Content />;
}
