import type { Metadata } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { componentsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(componentsNavItem);

export default function Page() {
  return <ContentsSection section={componentsNavItem} />;
}
