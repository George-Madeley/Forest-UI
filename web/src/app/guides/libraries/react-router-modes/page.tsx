import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { librariesReactRouterModesNavItem } from "./item";

export const metadata: Metadata = pageMetadata(
  librariesReactRouterModesNavItem
);

export default guidePage(Content, librariesReactRouterModesNavItem);
