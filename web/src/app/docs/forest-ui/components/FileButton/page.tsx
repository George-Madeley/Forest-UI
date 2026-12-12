import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { fileButtonNavItem } from "./item";

export const metadata: Metadata = pageMetadata(fileButtonNavItem);

export default docsPage(Content);
