import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configKnipNavItem } from "./item";

export const metadata: Metadata = pageMetadata(configKnipNavItem);

export default docsPage(Content);
