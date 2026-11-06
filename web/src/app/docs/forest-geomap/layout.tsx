import { PropsWithChildren } from "react";

import DocsLayout from "~/components/layout/DocsLayout";
import { libraryMetadata } from "~/utils/docsLibrary";

import { geoMapDocs } from "./item";

export const metadata = libraryMetadata("geomap");

export default function Layout(props: PropsWithChildren) {
  return (
    <DocsLayout docs={geoMapDocs} library="geomap">
      {props.children}
    </DocsLayout>
  );
}
