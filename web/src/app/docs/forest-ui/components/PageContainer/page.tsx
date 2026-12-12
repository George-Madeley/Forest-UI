import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { pageContainerNavItem } from "./item";

export const metadata: Metadata = pageMetadata(pageContainerNavItem);

export default docsPage(Content);
