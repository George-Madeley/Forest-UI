import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configEslintNavItem } from "./item";

export const metadata: Metadata = pageMetadata(configEslintNavItem);

export default docsPage(Content);
