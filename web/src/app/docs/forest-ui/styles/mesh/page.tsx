import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { meshNavItem } from "./item";

export const metadata = pageMetadata(meshNavItem);

export default docsPage(Content);
