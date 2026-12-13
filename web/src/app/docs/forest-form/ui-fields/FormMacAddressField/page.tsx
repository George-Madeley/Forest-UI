import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formMacAddressFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formMacAddressFieldNavItem);

export default docsPage(Content);
