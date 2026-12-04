import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { coordinateFieldNavItem } from "./item";

export const metadata = pageMetadata(coordinateFieldNavItem);

export default function Page() {
  return <Content />;
}
