import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapControlsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(geoMapControlsNavItem);

export default docsPage(Content);
