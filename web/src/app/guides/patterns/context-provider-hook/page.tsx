import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { patternsContextProviderHookNavItem } from "./item";

export const metadata: Metadata = pageMetadata(
  patternsContextProviderHookNavItem
);

export default guidePage(Content, patternsContextProviderHookNavItem);
