import type { Metadata } from "next";
import { PropsWithChildren } from "react";

import DocsLayout from "~/components/docs/DocsLayout";
import { libraryMetadata } from "~/utils/docsLibrary";

import { formDocs } from "./item";

export const metadata: Metadata = libraryMetadata("form");

export default function Layout(props: PropsWithChildren) {
  return (
    <DocsLayout docs={formDocs} library="form">
      {props.children}
    </DocsLayout>
  );
}
