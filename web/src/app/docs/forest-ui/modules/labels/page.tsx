import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { labelsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(labelsNavItem);

export default docsPage(Content);
