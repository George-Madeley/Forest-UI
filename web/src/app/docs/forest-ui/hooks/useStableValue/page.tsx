import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useStableValueNavItem } from "./item";

export const metadata = pageMetadata(useStableValueNavItem);

export default docsPage(Content);
