import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useClipboardNavItem } from "./item";

export const metadata = pageMetadata(useClipboardNavItem);

export default docsPage(Content);
