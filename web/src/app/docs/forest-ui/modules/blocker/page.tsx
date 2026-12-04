import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { blockerNavItem } from "./item";

export const metadata = pageMetadata(blockerNavItem);

export default function Page() {
  return <Content />;
}
