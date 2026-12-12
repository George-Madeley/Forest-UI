import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapShapesNavItem } from "./item";

export const metadata: Metadata = pageMetadata(geoMapShapesNavItem);

export default docsPage(Content);
