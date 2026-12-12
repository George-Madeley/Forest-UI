import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapLayersNavItem } from "./item";

export const metadata: Metadata = pageMetadata(geoMapLayersNavItem);

export default docsPage(Content);
