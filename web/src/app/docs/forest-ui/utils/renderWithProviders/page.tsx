import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { renderWithProvidersNavItem } from "./item";

export const metadata: Metadata = pageMetadata(renderWithProvidersNavItem);

export default docsPage(Content);
