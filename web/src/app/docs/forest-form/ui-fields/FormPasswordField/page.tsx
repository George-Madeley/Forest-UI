import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formPasswordFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formPasswordFieldNavItem);

export default docsPage(Content);
