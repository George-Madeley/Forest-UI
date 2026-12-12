import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useToggleNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useToggleNavItem);

export default docsPage(Content);
