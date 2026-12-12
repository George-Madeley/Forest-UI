import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useSsrNavItem } from "./item";

export const metadata = pageMetadata(useSsrNavItem);

export default docsPage(Content);
