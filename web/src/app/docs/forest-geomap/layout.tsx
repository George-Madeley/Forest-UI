import type { Metadata } from "next";
import { PropsWithChildren } from "react";

import DocsLayout from "~/components/docs/DocsLayout";
import { libraryMetadata } from "~/utils/docsLibrary";

import { geoMapDocs } from "./item";

export const metadata: Metadata = libraryMetadata("geomap");

export default function Layout(props: PropsWithChildren) {
  return (
    <DocsLayout docs={geoMapDocs} library="geomap">
      {props.children}
    </DocsLayout>
  );
}
