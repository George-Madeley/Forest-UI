import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useToggleNavItem } from "./item";

export const metadata = pageMetadata(useToggleNavItem);

export default function Page() {
  return <Content />;
}
