import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { progressDialogNavItem } from "./item";

export const metadata: Metadata = pageMetadata(progressDialogNavItem);

export default docsPage(Content);
