import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { errorReportNavItem } from "./item";

export const metadata = pageMetadata(errorReportNavItem);

export default docsPage(Content);
