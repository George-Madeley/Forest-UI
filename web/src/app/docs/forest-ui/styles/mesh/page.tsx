import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { meshNavItem } from "./item";

export const metadata: Metadata = pageMetadata(meshNavItem);

export default docsPage(Content);
