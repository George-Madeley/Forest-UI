import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { errorBoundaryNavItem } from "./item";

export const metadata: Metadata = pageMetadata(errorBoundaryNavItem);

export default docsPage(Content);
