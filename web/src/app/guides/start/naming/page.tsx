import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { startNamingNavItem } from "./item";

export const metadata: Metadata = pageMetadata(startNamingNavItem);

export default guidePage(Content, startNamingNavItem);
