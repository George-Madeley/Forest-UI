import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { themeNavItem } from "./item";

export const metadata = pageMetadata(themeNavItem);

export default docsPage(Content);
