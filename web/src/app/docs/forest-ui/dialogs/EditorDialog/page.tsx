import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { editorDialogNavItem } from "./item";

export const metadata: Metadata = pageMetadata(editorDialogNavItem);

export default docsPage(Content);
