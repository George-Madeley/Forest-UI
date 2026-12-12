import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useTimeoutNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useTimeoutNavItem);

export default docsPage(Content);
