import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formTextFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formTextFieldNavItem);

export default docsPage(Content);
