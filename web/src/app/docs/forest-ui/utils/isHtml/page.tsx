import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { isHtmlNavItem } from "./item";

export const metadata = pageMetadata(isHtmlNavItem);

export default function Page() {
  return <Content />;
}
