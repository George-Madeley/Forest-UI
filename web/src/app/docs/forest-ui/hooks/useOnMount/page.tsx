import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useOnMountNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useOnMountNavItem);

export default docsPage(Content);
