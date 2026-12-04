import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { iconStatusNavItem } from "./item";

export const metadata = pageMetadata(iconStatusNavItem);

export default function Page() {
  return <Content />;
}
