import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { grpcNavItem } from "./item";

export const metadata = pageMetadata(grpcNavItem);

export default function Page() {
  return <Content />;
}
