import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { blockerNavItem } from "./item";

export const metadata: Metadata = pageMetadata(blockerNavItem);

export default docsPage(Content);
