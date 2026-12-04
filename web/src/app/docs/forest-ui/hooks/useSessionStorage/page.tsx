import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useSessionStorageNavItem } from "./item";

export const metadata = pageMetadata(useSessionStorageNavItem);

export default function Page() {
  return <Content />;
}
