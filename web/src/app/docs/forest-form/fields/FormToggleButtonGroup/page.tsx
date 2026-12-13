import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formToggleButtonGroupNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formToggleButtonGroupNavItem);

export default docsPage(Content);
