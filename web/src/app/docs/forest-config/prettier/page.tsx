import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configPrettierNavItem } from "./item";

export const metadata = pageMetadata(configPrettierNavItem);

export default docsPage(Content);
