import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useTimeoutNavItem } from "./item";

export const metadata = pageMetadata(useTimeoutNavItem);

export default function Page() {
  return <Content />;
}
