import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { patternsThemedComponentsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(patternsThemedComponentsNavItem);

export default guidePage(Content, patternsThemedComponentsNavItem);
