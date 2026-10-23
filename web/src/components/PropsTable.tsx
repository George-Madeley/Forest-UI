import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { Fragment } from "react";

import Code from "~/components/code/Code";
import {
  componentProps,
  ComponentPropsDoc,
  ExtendsDoc,
} from "~/gen/props/forestUiProps";

import SectionHeading from "./layout/SectionHeading";

/**
 * Renders TSDoc text, formatting `` `code` `` spans and keeping paragraphs.
 */
function TsDoc(props: { text: string }) {
  return props.text.split(/\n{2,}/).map((paragraph, paragraphIndex) => (
    <Typography key={paragraphIndex} variant="body2">
      {paragraph
        .split("`")
        .map((part, index) =>
          index % 2 ? <Code key={index}>{part}</Code> : part
        )}
    </Typography>
  ));
}

function ExtendsLink(props: { base: ExtendsDoc }) {
  const code = <Code>{props.base.text}</Code>;
  if (!props.base.href) return code;

  const isExternal = props.base.href.startsWith("http");
  return (
    <Link
      component={isExternal ? "a" : NextLink}
      href={props.base.href}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {code}
    </Link>
  );
}

interface PropsTableProps {
  /**
   * The component ID used for adding heading to table of contents
   */
  id: string;
  /**
   * The `@forest/ui` component whose props are listed
   */
  component: keyof typeof componentProps;
  hideHeading?: boolean;
}

/**
 * Renders a table describing each prop of an `@forest/ui` component, generated
 * from its TSDoc by `scripts/generateProps.ts`.
 */
export default function PropsTable(props: PropsTableProps) {
  const doc: ComponentPropsDoc = componentProps[props.component];

  return (
    <Stack spacing={2}>
      {!props.hideHeading && (
        <SectionHeading id={props.id}>Props</SectionHeading>
      )}
      {doc.extends.length > 0 && (
        <Typography>
          <Code>{doc.propsType}</Code> extends{" "}
          {doc.extends.map((base, index) => (
            <Fragment key={base.text}>
              {index > 0 && (index === doc.extends.length - 1 ? " and " : ", ")}
              <ExtendsLink base={base} />
            </Fragment>
          ))}
          , so those props are accepted too.
        </Typography>
      )}
      {doc.props.length === 0 ? (
        <Typography>No additional props.</Typography>
      ) : (
        <TableContainer sx={{ width: "100%" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Default</TableCell>
                <TableCell>Description</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {doc.props.map((prop) => (
                <TableRow key={prop.name}>
                  <TableCell
                    sx={{
                      fontWeight: 700,
                      color: "var(--mui-palette-primary-light)",
                      whiteSpace: "nowrap",
                      textDecoration:
                        prop.deprecated !== undefined
                          ? "line-through"
                          : undefined,
                    }}
                  >
                    <Code>
                      {prop.name}
                      {prop.required && "*"}
                    </Code>
                  </TableCell>
                  <TableCell>
                    <Code>{prop.type}</Code>
                  </TableCell>
                  <TableCell>
                    {prop.defaultValue && <Code>{prop.defaultValue}</Code>}
                  </TableCell>
                  <TableCell>
                    <Stack spacing={1}>
                      {prop.deprecated !== undefined && (
                        <Stack direction="row" spacing={1}>
                          <Chip
                            color="warning"
                            label="Deprecated"
                            size="small"
                          />
                          {prop.deprecated && <TsDoc text={prop.deprecated} />}
                        </Stack>
                      )}
                      <TsDoc text={prop.description} />
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Stack>
  );
}
