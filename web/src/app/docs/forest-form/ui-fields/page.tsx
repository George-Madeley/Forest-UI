import type { Metadata } from "next";

import ContentsSection from "~/components/contents/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { formUiFieldsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formUiFieldsNavItem);

export default function Page() {
  return <ContentsSection section={formUiFieldsNavItem} />;
}
