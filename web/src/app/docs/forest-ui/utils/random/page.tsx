import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { randomNavItem } from "./item";

export const metadata = pageMetadata(randomNavItem);

export default docsPage(Content);
