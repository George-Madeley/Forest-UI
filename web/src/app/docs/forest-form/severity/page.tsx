import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formSeverityNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formSeverityNavItem);

export default docsPage(Content);
