import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useWindowSizeNavItem } from "./item";

export const metadata = pageMetadata(useWindowSizeNavItem);

export default function Page() {
  return <Content />;
}
