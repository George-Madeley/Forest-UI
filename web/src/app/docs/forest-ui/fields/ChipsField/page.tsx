import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { chipsFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(chipsFieldNavItem);

export default docsPage(Content);
