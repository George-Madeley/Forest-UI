import type { Metadata } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { formFieldsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formFieldsNavItem);

export default function Page() {
  return <ContentsSection section={formFieldsNavItem} />;
}
