import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configPrettierNavItem } from "./item";

export const metadata: Metadata = pageMetadata(configPrettierNavItem);

export default docsPage(Content);
