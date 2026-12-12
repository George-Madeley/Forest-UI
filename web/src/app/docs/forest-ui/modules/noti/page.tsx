import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { notiNavItem } from "./item";

export const metadata: Metadata = pageMetadata(notiNavItem);

export default docsPage(Content);
