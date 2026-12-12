import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapMapNavItem } from "./item";

export const metadata: Metadata = pageMetadata(geoMapMapNavItem);

export default docsPage(Content);
