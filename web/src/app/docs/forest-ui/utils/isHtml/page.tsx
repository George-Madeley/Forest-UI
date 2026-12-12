import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { isHtmlNavItem } from "./item";

export const metadata: Metadata = pageMetadata(isHtmlNavItem);

export default docsPage(Content);
