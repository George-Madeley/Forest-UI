import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { reportCardNavItem } from "./item";

export const metadata = pageMetadata(reportCardNavItem);

export default docsPage(Content);
