import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useLoadingNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useLoadingNavItem);

export default docsPage(Content);
