import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { networkNavItem } from "./item";

export const metadata = pageMetadata(networkNavItem);

export default docsPage(Content);
