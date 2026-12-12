import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configViteNavItem } from "./item";

export const metadata: Metadata = pageMetadata(configViteNavItem);

export default docsPage(Content);
