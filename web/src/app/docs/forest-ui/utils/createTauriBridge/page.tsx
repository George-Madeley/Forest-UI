import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { createTauriBridgeNavItem } from "./item";

export const metadata: Metadata = pageMetadata(createTauriBridgeNavItem);

export default docsPage(Content);
