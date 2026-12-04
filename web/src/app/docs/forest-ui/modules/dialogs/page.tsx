import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { dialogsNavItem } from "./item";

export const metadata = pageMetadata(dialogsNavItem);

export default function Page() {
  return <Content />;
}
