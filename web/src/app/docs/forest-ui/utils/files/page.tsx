import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { filesNavItem } from "./item";

export const metadata = pageMetadata(filesNavItem);

export default docsPage(Content);
