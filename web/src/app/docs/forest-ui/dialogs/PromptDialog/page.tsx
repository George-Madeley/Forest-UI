import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { promptDialogNavItem } from "./item";

export const metadata: Metadata = pageMetadata(promptDialogNavItem);

export default docsPage(Content);
