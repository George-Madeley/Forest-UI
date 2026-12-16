import Link from "@mui/material/Link";
import type { Route } from "next";

import Code from "~/components/code/Code";
import NextLink from "~/components/NextLink";
import { allApiSymbols } from "~/utils/api";

/**
 * API page of each exported name. Names exported more than once are left
 * out as the target would be ambiguous.
 */
const hrefsByName = new Map(
  allApiSymbols
    .filter(
      (symbol, _, symbols) =>
        symbols.filter((other) => other.name === symbol.name).length === 1
    )
    .map((symbol) => [symbol.name, symbol.href])
);

interface ReferenceLinkedTypeProps {
  children: string;
}

/**
 * Renders a type as code, linking names of library exports to their API
 * pages.
 */
export default function ReferenceLinkedType(props: ReferenceLinkedTypeProps) {
  return (
    <Code>
      {props.children.split(/([A-Za-z_$][\w$]*)/).map((part, index) => {
        const href = hrefsByName.get(part);
        return href ? (
          <Link component={NextLink} href={href as Route} key={index}>
            {part}
          </Link>
        ) : (
          part
        );
      })}
    </Code>
  );
}
