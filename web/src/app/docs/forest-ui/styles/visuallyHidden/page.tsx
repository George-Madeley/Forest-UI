import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { visuallyHiddenNavItem } from "./item";

export const metadata: Metadata = pageMetadata(visuallyHiddenNavItem);

export default docsPage(Content);
