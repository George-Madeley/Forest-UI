import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { reportCardNavItem } from "./item";

export const metadata: Metadata = pageMetadata(reportCardNavItem);

export default docsPage(Content);
