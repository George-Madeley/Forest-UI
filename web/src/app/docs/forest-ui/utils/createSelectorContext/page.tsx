import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { createSelectorContextNavItem } from "./item";

export const metadata = pageMetadata(createSelectorContextNavItem);

export default docsPage(Content);
