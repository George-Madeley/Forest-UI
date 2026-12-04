import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { infoLabelNavItem } from "./item";

export const metadata = pageMetadata(infoLabelNavItem);

export default function Page() {
  return <Content />;
}
