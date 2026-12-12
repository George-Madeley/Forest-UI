import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { filesNavItem } from "./item";

export const metadata: Metadata = pageMetadata(filesNavItem);

export default docsPage(Content);
