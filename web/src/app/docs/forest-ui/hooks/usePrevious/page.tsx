import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { usePreviousNavItem } from "./item";

export const metadata = pageMetadata(usePreviousNavItem);

export default function Page() {
  return <Content />;
}
