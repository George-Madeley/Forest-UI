import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { patternsFormsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(patternsFormsNavItem);

export default guidePage(Content, patternsFormsNavItem);
