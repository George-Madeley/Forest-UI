import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formInstallationNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formInstallationNavItem);

export default docsPage(Content);
