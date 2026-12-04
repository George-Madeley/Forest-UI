import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useActivePageNavItem } from "./item";

export const metadata = pageMetadata(useActivePageNavItem);

export default function Page() {
  return <Content />;
}
