import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { passwordFieldNavItem } from "./item";

export const metadata = pageMetadata(passwordFieldNavItem);

export default function Page() {
  return <Content />;
}
