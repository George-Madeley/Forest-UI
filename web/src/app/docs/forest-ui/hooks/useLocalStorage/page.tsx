import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useLocalStorageNavItem } from "./item";

export const metadata = pageMetadata(useLocalStorageNavItem);

export default function Page() {
  return <Content />;
}
