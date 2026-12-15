import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { patternsAccessibilityNavItem } from "./item";

export const metadata: Metadata = pageMetadata(patternsAccessibilityNavItem);

export default guidePage(Content, patternsAccessibilityNavItem);
