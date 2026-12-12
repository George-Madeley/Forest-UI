import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useSessionStorageNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useSessionStorageNavItem);

export default docsPage(Content);
