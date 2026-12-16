import type { Metadata } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { formEnumFieldsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formEnumFieldsNavItem);

export default function Page() {
  return <ContentsSection section={formEnumFieldsNavItem} />;
}
