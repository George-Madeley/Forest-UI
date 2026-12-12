import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { dotsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(dotsNavItem);

export default docsPage(Content);
