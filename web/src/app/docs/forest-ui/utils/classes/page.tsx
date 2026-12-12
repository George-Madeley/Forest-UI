import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { classesNavItem } from "./item";

export const metadata: Metadata = pageMetadata(classesNavItem);

export default docsPage(Content);
