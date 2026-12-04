import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { awesomeIconNavItem } from "./item";

export const metadata = pageMetadata(awesomeIconNavItem);

export default function Page() {
  return <Content />;
}
