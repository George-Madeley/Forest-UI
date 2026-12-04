import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { retryAsyncNavItem } from "./item";

export const metadata = pageMetadata(retryAsyncNavItem);

export default function Page() {
  return <Content />;
}
