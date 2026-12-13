import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formCheckboxGroupNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formCheckboxGroupNavItem);

export default docsPage(Content);
