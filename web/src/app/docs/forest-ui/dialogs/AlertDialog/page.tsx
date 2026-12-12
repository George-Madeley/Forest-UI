import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { alertDialogNavItem } from "./item";

export const metadata: Metadata = pageMetadata(alertDialogNavItem);

export default docsPage(Content);
