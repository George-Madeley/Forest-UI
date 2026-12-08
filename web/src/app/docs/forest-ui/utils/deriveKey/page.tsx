import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { deriveKeyNavItem } from "./item";

export const metadata = pageMetadata(deriveKeyNavItem);

export default docsPage(Content);
