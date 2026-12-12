import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useUpdateEffectNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useUpdateEffectNavItem);

export default docsPage(Content);
