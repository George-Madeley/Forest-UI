import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { loadingReportNavItem } from "./item";

export const metadata = pageMetadata(loadingReportNavItem);

export default docsPage(Content);
