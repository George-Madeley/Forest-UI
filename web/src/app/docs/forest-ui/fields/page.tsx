import type { Metadata } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { fieldsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(fieldsNavItem);

export default function Page() {
  return <ContentsSection section={fieldsNavItem} />;
}
