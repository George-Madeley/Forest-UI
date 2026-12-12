import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configInstallationNavItem } from "./item";

export const metadata: Metadata = pageMetadata(configInstallationNavItem);

export default docsPage(Content);
