import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { zodNavItem } from "./item";

export const metadata: Metadata = pageMetadata(zodNavItem);

export default docsPage(Content);
