import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { iconsNavItem } from "./item";

export const metadata = pageMetadata(iconsNavItem);

export default function Page() {
  return <Content />;
}
