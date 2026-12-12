import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { passwordFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(passwordFieldNavItem);

export default docsPage(Content);
