import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useStableValueNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useStableValueNavItem);

export default docsPage(Content);
