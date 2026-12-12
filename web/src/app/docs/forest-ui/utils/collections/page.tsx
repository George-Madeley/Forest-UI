import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { collectionsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(collectionsNavItem);

export default docsPage(Content);
