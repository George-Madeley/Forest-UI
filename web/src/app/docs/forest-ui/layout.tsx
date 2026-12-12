import type { Metadata } from "next";
import { PropsWithChildren } from "react";

import DocsLayout from "~/components/layout/DocsLayout";
import { libraryMetadata } from "~/utils/docsLibrary";

import { uiDocs } from "./item";

export const metadata: Metadata = libraryMetadata("ui");

export default function Layout(props: PropsWithChildren) {
  return (
    <DocsLayout docs={uiDocs} library="ui">
      {props.children}
    </DocsLayout>
  );
}
