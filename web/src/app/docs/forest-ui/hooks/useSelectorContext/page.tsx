import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useSelectorContextNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useSelectorContextNavItem);

export default docsPage(Content);
