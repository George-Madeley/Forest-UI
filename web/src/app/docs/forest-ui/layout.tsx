import { PropsWithChildren } from "react";

import DocsLayout from "~/components/layout/DocsLayout";

import { uiDocs } from "./item";

export default function Layout(props: PropsWithChildren) {
  return (
    <DocsLayout docs={uiDocs} library="ui">
      {props.children}
    </DocsLayout>
  );
}
