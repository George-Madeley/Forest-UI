import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formAutocompleteNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formAutocompleteNavItem);

export default docsPage(Content);
