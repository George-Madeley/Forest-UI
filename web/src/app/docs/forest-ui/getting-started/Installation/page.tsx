import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { installationNavItem } from "./item";

export const metadata: Metadata = pageMetadata(installationNavItem);

export default docsPage(Content);
