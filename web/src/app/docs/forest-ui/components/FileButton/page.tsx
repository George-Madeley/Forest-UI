import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { fileButtonNavItem } from "./item";

export const metadata = pageMetadata(fileButtonNavItem);

export default docsPage(Content);
