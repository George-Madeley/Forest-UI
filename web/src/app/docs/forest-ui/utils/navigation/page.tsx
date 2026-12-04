import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { navigationNavItem } from "./item";

export const metadata = pageMetadata(navigationNavItem);

export default function Page() {
  return <Content />;
}
