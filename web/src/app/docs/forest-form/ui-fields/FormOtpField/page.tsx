import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formOtpFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formOtpFieldNavItem);

export default docsPage(Content);
