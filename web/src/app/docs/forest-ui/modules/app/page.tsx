import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { appNavItem } from "./item";

export const metadata: Metadata = pageMetadata(appNavItem);

export default docsPage(Content);
