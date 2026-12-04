import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { phoneFieldNavItem } from "./item";

export const metadata = pageMetadata(phoneFieldNavItem);

export default function Page() {
  return <Content />;
}
