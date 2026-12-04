import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useUpdateEffectNavItem } from "./item";

export const metadata = pageMetadata(useUpdateEffectNavItem);

export default function Page() {
  return <Content />;
}
