import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useClipboardNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useClipboardNavItem);

export default docsPage(Content);
