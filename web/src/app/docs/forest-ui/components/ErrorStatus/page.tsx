import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { errorStatusNavItem } from "./item";

export const metadata = pageMetadata(errorStatusNavItem);

export default docsPage(Content);
