import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { zodNavItem } from "./item";

export const metadata = pageMetadata(zodNavItem);

export default docsPage(Content);
