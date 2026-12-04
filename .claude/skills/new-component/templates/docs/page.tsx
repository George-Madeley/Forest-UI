import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { placeholderNavItem } from "./item";

export const metadata = pageMetadata(placeholderNavItem);

export default function Page() {
  return <Content />;
}
