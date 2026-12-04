import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { collectionsNavItem } from "./item";

export const metadata = pageMetadata(collectionsNavItem);

export default function Page() {
  return <Content />;
}
