import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formEnumSelectNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formEnumSelectNavItem);

export default docsPage(Content);
