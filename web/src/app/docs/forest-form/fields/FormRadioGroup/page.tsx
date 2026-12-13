import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formRadioGroupNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formRadioGroupNavItem);

export default docsPage(Content);
