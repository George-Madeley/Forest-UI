import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { dashboardLayoutNavItem } from "./item";

export const metadata: Metadata = pageMetadata(dashboardLayoutNavItem);

export default docsPage(Content);
