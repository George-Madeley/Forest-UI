import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { grpcNavItem } from "./item";

export const metadata: Metadata = pageMetadata(grpcNavItem);

export default docsPage(Content);
