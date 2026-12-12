import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { themeNavItem } from "./item";

export const metadata: Metadata = pageMetadata(themeNavItem);

export default docsPage(Content);
