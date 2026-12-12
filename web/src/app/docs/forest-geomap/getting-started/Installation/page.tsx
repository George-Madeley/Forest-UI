import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapInstallationNavItem } from "./item";

export const metadata: Metadata = pageMetadata(geoMapInstallationNavItem);

export default docsPage(Content);
