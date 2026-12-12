import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useLocalStorageNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useLocalStorageNavItem);

export default docsPage(Content);
