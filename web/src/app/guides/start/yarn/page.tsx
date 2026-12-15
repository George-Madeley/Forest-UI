import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { startYarnNavItem } from "./item";

export const metadata: Metadata = pageMetadata(startYarnNavItem);

export default guidePage(Content, startYarnNavItem);
