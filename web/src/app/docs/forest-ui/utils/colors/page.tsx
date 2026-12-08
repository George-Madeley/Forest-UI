import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { colorsNavItem } from "./item";

export const metadata = pageMetadata(colorsNavItem);

export default docsPage(Content);
