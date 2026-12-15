import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { patternsDataFetchingNavItem } from "./item";

export const metadata: Metadata = pageMetadata(patternsDataFetchingNavItem);

export default guidePage(Content, patternsDataFetchingNavItem);
