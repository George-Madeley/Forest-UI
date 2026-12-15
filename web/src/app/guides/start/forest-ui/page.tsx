import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { startForestUiNavItem } from "./item";

export const metadata: Metadata = pageMetadata(startForestUiNavItem);

export default guidePage(Content, startForestUiNavItem);
