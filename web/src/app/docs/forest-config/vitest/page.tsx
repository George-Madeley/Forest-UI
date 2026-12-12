import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configVitestNavItem } from "./item";

export const metadata: Metadata = pageMetadata(configVitestNavItem);

export default docsPage(Content);
