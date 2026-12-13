import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formEnumAutocompleteNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formEnumAutocompleteNavItem);

export default docsPage(Content);
