import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useStateWithHistoryNavItem } from "./item";

export const metadata = pageMetadata(useStateWithHistoryNavItem);

export default function Page() {
  return <Content />;
}
