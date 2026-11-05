import { PropsWithChildren } from "react";

import DocsLayout from "~/components/layout/DocsLayout";

import { geoMapDocs } from "./item";

export default function Layout(props: PropsWithChildren) {
  return (
    <DocsLayout docs={geoMapDocs} library="geomap">
      {props.children}
    </DocsLayout>
  );
}
