import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { ipAddressFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(ipAddressFieldNavItem);

export default docsPage(Content);
