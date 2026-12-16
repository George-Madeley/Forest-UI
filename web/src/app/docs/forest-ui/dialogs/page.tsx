import type { Metadata } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { dialogsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(dialogsNavItem);

export default function Page() {
  return <ContentsSection section={dialogsNavItem} />;
}
