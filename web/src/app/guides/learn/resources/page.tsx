import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { learnResourcesNavItem } from "./item";

export const metadata: Metadata = pageMetadata(learnResourcesNavItem);

export default guidePage(Content, learnResourcesNavItem);
