import type { Metadata } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { hooksNavItem } from "./item";

export const metadata: Metadata = pageMetadata(hooksNavItem);

export default function Page() {
  return <ContentsSection section={hooksNavItem} />;
}
