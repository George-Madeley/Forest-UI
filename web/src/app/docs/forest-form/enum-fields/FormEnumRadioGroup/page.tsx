import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formEnumRadioGroupNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formEnumRadioGroupNavItem);

export default docsPage(Content);
