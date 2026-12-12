import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useActivePageNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useActivePageNavItem);

export default docsPage(Content);
