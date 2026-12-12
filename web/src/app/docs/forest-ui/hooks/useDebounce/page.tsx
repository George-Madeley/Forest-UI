import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useDebounceNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useDebounceNavItem);

export default docsPage(Content);
