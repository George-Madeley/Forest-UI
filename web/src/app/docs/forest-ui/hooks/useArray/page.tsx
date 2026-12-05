import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useArrayNavItem } from "./item";

export const metadata = pageMetadata(useArrayNavItem);

export default docsPage(Content);
