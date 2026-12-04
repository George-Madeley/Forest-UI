import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { plateButtonNavItem } from "./item";

export const metadata = pageMetadata(plateButtonNavItem);

export default function Page() {
  return <Content />;
}
