import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formSelectNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formSelectNavItem);

export default docsPage(Content);
