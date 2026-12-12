import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { awesomeIconNavItem } from "./item";

export const metadata: Metadata = pageMetadata(awesomeIconNavItem);

export default docsPage(Content);
