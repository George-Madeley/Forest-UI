import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { usePreviousNavItem } from "./item";

export const metadata: Metadata = pageMetadata(usePreviousNavItem);

export default docsPage(Content);
