import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapDevicesNavItem } from "./item";

export const metadata: Metadata = pageMetadata(geoMapDevicesNavItem);

export default docsPage(Content);
