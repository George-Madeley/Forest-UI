import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formEnumCheckboxGroupNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formEnumCheckboxGroupNavItem);

export default docsPage(Content);
