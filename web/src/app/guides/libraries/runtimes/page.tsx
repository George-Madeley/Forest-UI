import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { librariesRuntimesNavItem } from "./item";

export const metadata: Metadata = pageMetadata(librariesRuntimesNavItem);

export default guidePage(Content, librariesRuntimesNavItem);
