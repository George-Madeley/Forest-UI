import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formIpAddressFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formIpAddressFieldNavItem);

export default docsPage(Content);
