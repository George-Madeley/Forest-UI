import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useWindowSizeNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useWindowSizeNavItem);

export default docsPage(Content);
