import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { stringsNavItem } from "./item";

export const metadata = pageMetadata(stringsNavItem);

export default docsPage(Content);
