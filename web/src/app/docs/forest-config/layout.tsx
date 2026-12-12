import type { Metadata } from "next";
import { PropsWithChildren } from "react";

import DocsLayout from "~/components/layout/DocsLayout";
import { libraryMetadata } from "~/utils/docsLibrary";

import { configDocs } from "./item";

export const metadata: Metadata = libraryMetadata("config");

export default function Layout(props: PropsWithChildren) {
  return (
    <DocsLayout docs={configDocs} library="config">
      {props.children}
    </DocsLayout>
  );
}
