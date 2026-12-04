import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { remoteIconNavItem } from "./item";

export const metadata = pageMetadata(remoteIconNavItem);

export default function Page() {
  return <Content />;
}
