import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapOverviewNavItem } from "./item";

export const metadata: Metadata = pageMetadata(geoMapOverviewNavItem);

export default docsPage(Content);
