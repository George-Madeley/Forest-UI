import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useSizeNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useSizeNavItem);

export default docsPage(Content);
