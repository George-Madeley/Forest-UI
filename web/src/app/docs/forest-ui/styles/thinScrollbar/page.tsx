import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { thinScrollbarNavItem } from "./item";

export const metadata: Metadata = pageMetadata(thinScrollbarNavItem);

export default docsPage(Content);
