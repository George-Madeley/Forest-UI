import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configEslintNavItem } from "./item";

export const metadata = pageMetadata(configEslintNavItem);

export default docsPage(Content);
