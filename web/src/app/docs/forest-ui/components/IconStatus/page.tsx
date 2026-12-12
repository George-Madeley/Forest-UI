import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { iconStatusNavItem } from "./item";

export const metadata: Metadata = pageMetadata(iconStatusNavItem);

export default docsPage(Content);
