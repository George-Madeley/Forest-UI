import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useSelectorContextNavItem } from "./item";

export const metadata = pageMetadata(useSelectorContextNavItem);

export default docsPage(Content);
