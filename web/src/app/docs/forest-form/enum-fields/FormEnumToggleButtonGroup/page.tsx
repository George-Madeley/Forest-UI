import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formEnumToggleButtonGroupNavItem } from "./item";

export const metadata: Metadata = pageMetadata(
  formEnumToggleButtonGroupNavItem
);

export default docsPage(Content);
