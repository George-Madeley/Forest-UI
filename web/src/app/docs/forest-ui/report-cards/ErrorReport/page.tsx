import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { errorReportNavItem } from "./item";

export const metadata: Metadata = pageMetadata(errorReportNavItem);

export default docsPage(Content);
