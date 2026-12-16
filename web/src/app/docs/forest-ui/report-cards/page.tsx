import type { Metadata } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { reportCardsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(reportCardsNavItem);

export default function Page() {
  return <ContentsSection section={reportCardsNavItem} />;
}
