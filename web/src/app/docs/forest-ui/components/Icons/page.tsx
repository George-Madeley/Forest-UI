import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { iconsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(iconsNavItem);

export default docsPage(Content);
