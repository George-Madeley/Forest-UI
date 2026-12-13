import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formGutterNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formGutterNavItem);

export default docsPage(Content);
