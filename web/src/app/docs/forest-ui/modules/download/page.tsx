import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { downloadNavItem } from "./item";

export const metadata = pageMetadata(downloadNavItem);

export default function Page() {
  return <Content />;
}
