import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { buttonDropdownNavItem } from "./item";

export const metadata: Metadata = pageMetadata(buttonDropdownNavItem);

export default docsPage(Content);
