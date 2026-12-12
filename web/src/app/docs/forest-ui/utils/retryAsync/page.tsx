import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { retryAsyncNavItem } from "./item";

export const metadata: Metadata = pageMetadata(retryAsyncNavItem);

export default docsPage(Content);
