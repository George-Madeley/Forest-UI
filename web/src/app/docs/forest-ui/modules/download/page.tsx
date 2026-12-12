import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { downloadNavItem } from "./item";

export const metadata: Metadata = pageMetadata(downloadNavItem);

export default docsPage(Content);
