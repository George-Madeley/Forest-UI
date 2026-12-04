import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useDebounceNavItem } from "./item";

export const metadata = pageMetadata(useDebounceNavItem);

export default function Page() {
  return <Content />;
}
