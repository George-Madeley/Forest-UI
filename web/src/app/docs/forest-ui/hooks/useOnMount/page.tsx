import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useOnMountNavItem } from "./item";

export const metadata = pageMetadata(useOnMountNavItem);

export default docsPage(Content);
