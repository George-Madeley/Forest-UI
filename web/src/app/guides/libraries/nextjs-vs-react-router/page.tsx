import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { librariesNextjsVsReactRouterNavItem } from "./item";

export const metadata: Metadata = pageMetadata(
  librariesNextjsVsReactRouterNavItem
);

export default guidePage(Content, librariesNextjsVsReactRouterNavItem);
