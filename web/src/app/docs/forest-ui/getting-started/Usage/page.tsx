import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { usageNavItem } from "./item";

export const metadata: Metadata = pageMetadata(usageNavItem);

export default docsPage(Content);
