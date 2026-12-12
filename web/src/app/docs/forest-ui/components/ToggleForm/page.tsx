import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { toggleFormNavItem } from "./item";

export const metadata: Metadata = pageMetadata(toggleFormNavItem);

export default docsPage(Content);
