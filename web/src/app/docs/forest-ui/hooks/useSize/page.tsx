import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useSizeNavItem } from "./item";

export const metadata = pageMetadata(useSizeNavItem);

export default function Page() {
  return <Content />;
}
