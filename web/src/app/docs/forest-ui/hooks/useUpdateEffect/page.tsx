import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useUpdateEffectNavItem } from "./item";

export const metadata = pageMetadata(useUpdateEffectNavItem);

export default docsPage(Content);
