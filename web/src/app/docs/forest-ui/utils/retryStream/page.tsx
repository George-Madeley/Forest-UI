import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { retryStreamNavItem } from "./item";

export const metadata: Metadata = pageMetadata(retryStreamNavItem);

export default docsPage(Content);
