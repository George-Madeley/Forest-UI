import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { patternsComponentsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(patternsComponentsNavItem);

export default guidePage(Content, patternsComponentsNavItem);
