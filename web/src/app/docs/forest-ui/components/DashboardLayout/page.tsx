import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { dashboardLayoutNavItem } from "./item";

export const metadata = pageMetadata(dashboardLayoutNavItem);

export default function Page() {
  return <Content />;
}
