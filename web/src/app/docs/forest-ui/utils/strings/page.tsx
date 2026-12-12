import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { stringsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(stringsNavItem);

export default docsPage(Content);
