import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { notiNavItem } from "./item";

export const metadata = pageMetadata(notiNavItem);

export default function Page() {
  return <Content />;
}
