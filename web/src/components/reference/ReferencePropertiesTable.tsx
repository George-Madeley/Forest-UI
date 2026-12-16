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
import { Fragment } from "react";

import Code from "~/components/code/Code";
import NextLink from "~/components/NextLink";
import ReferenceDocComment from "~/components/reference/ReferenceDocComment";
import ReferenceLinkedType from "~/components/reference/ReferenceLinkedType";
import TocHeading from "~/components/toc/TocHeading";
import { Heading } from "~/contexts/tocContext";
import { ApiExtends, ApiMember } from "~/types/api";

function ExtendsLink(props: { base: ApiExtends }) {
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

interface ReferencePropertiesTableProps {
  /**
   * The heading ID used for adding heading to table of contents
   */
  id: string;
  /**
   * Table of contents level of the heading
   */
  level?: Heading["level"];
  /**
   * Heading of the table, e.g. "Props" or "Properties"
   */
  title: string;
  /**
   * Name of the type the members belong to, e.g. `PlateButtonProps`
   */
  membersOf: string;
  members: ApiMember[];
  extends?: ApiExtends[];
}

/**
 * Renders a table describing each member (prop or property) of a type,
 * generated from its TSDoc by `scripts/generateApi.ts`.
 */
export default function ReferencePropertiesTable(
  props: ReferencePropertiesTableProps
) {
  const bases = props.extends ?? [];

  return (
    <Stack spacing={2}>
      <TocHeading id={props.id} level={props.level}>
        {props.title}
      </TocHeading>
      {bases.length > 0 && (
        <Typography>
          <Code>{props.membersOf}</Code> extends{" "}
          {bases.map((base, index) => (
            <Fragment key={base.text}>
              {index > 0 && (index === bases.length - 1 ? " and " : ", ")}
              <ExtendsLink base={base} />
            </Fragment>
          ))}
          , so its members are accepted too.
        </Typography>
      )}
      {props.members.length === 0 ? (
        <Typography>No additional members.</Typography>
      ) : (
        <>
          <TableContainer
            aria-label={`${props.title} of ${props.membersOf}`}
            role="region"
            sx={{ width: "100%" }}
            tabIndex={0}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Required</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Default</TableCell>
                  <TableCell sx={{ minWidth: 240 }}>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {props.members.map((member) => (
                  <TableRow key={member.name}>
                    <TableCell
                      sx={{
                        fontWeight: 700,
                        color: "var(--mui-palette-primary-light)",
                        whiteSpace: "nowrap",
                        textDecoration:
                          member.deprecated !== undefined
                            ? "line-through"
                            : undefined,
                      }}
                    >
                      <Code>{member.name}</Code>
                    </TableCell>
                    <TableCell>{member.required ? "Yes" : "No"}</TableCell>
                    <TableCell>
                      <ReferenceLinkedType>{member.type}</ReferenceLinkedType>
                    </TableCell>
                    <TableCell>
                      {member.defaultValue && (
                        <Code>{member.defaultValue}</Code>
                      )}
                    </TableCell>
                    <TableCell>
                      <Stack spacing={1}>
                        {member.deprecated !== undefined && (
                          <Stack direction="row" spacing={1}>
                            <Chip
                              color="warning"
                              label="Deprecated"
                              size="small"
                            />
                            <ReferenceDocComment text={member.deprecated} />
                          </Stack>
                        )}
                        <ReferenceDocComment text={member.description} />
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </Stack>
  );
}
