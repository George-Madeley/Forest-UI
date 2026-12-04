import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { usageNavItem } from "./item";

export const metadata = pageMetadata(usageNavItem);

export default function Page() {
  return <Content />;
}
