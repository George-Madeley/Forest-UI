import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useStateWithHistoryNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useStateWithHistoryNavItem);

export default docsPage(Content);
