import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formCheckboxNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formCheckboxNavItem);

export default docsPage(Content);
