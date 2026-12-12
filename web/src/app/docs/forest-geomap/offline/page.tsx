import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapOfflineNavItem } from "./item";

export const metadata: Metadata = pageMetadata(geoMapOfflineNavItem);

export default docsPage(Content);
