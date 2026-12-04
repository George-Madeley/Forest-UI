import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { pageContainerNavItem } from "./item";

export const metadata = pageMetadata(pageContainerNavItem);

export default function Page() {
  return <Content />;
}
