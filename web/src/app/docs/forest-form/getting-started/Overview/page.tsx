import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formOverviewNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formOverviewNavItem);

export default docsPage(Content);
