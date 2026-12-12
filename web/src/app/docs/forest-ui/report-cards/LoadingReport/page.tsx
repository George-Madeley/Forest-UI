import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { loadingReportNavItem } from "./item";

export const metadata: Metadata = pageMetadata(loadingReportNavItem);

export default docsPage(Content);
