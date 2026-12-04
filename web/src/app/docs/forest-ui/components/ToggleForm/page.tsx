import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { toggleFormNavItem } from "./item";

export const metadata = pageMetadata(toggleFormNavItem);

export default function Page() {
  return <Content />;
}
