import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { labelsNavItem } from "./item";

export const metadata = pageMetadata(labelsNavItem);

export default function Page() {
  return <Content />;
}
