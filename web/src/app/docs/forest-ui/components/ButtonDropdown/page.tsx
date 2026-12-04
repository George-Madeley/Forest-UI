import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { buttonDropdownNavItem } from "./item";

export const metadata = pageMetadata(buttonDropdownNavItem);

export default function Page() {
  return <Content />;
}
