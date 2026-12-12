import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { themingNavItem } from "./item";

export const metadata: Metadata = pageMetadata(themingNavItem);

export default docsPage(Content);
