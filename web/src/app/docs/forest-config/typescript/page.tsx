import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configTypeScriptNavItem } from "./item";

export const metadata: Metadata = pageMetadata(configTypeScriptNavItem);

export default docsPage(Content);
