import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { otpFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(otpFieldNavItem);

export default docsPage(Content);
