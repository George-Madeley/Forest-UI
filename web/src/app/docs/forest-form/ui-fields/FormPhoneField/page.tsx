import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formPhoneFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formPhoneFieldNavItem);

export default docsPage(Content);
