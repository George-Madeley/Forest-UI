import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useSsrNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useSsrNavItem);

export default docsPage(Content);
