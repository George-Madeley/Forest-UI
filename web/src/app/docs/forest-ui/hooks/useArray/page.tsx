import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useArrayNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useArrayNavItem);

export default docsPage(Content);
