import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { startTypeScriptConfigNavItem } from "./item";

export const metadata: Metadata = pageMetadata(startTypeScriptConfigNavItem);

export default guidePage(Content, startTypeScriptConfigNavItem);
