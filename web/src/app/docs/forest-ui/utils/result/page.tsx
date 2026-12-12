import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { resultNavItem } from "./item";

export const metadata: Metadata = pageMetadata(resultNavItem);

export default docsPage(Content);
