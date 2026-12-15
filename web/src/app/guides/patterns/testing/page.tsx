import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { patternsTestingNavItem } from "./item";

export const metadata: Metadata = pageMetadata(patternsTestingNavItem);

export default guidePage(Content, patternsTestingNavItem);
