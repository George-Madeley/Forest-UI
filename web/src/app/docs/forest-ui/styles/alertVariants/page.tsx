import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { alertVariantsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(alertVariantsNavItem);

export default docsPage(Content);
