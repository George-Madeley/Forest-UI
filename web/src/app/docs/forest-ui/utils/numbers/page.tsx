import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { numbersNavItem } from "./item";

export const metadata: Metadata = pageMetadata(numbersNavItem);

export default docsPage(Content);
