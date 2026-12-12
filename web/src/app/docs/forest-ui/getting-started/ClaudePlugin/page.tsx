import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { claudePluginNavItem } from "./item";

export const metadata: Metadata = pageMetadata(claudePluginNavItem);

export default docsPage(Content);
