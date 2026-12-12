import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { overviewNavItem } from "./item";

export const metadata: Metadata = pageMetadata(overviewNavItem);

export default docsPage(Content);
