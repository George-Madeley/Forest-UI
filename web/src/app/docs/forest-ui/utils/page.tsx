import type { Metadata } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { utilsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(utilsNavItem);

export default function Page() {
  return <ContentsSection section={utilsNavItem} />;
}
