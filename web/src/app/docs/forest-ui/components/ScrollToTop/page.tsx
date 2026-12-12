import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { scrollToTopNavItem } from "./item";

export const metadata: Metadata = pageMetadata(scrollToTopNavItem);

export default docsPage(Content);
