import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import SectionHeading from "~/components/layout/SectionHeading";
import { Heading } from "~/contexts/tocContext";
import { ApiSignature } from "~/types/api";

import DocComment from "./DocComment";
import LinkedType from "./LinkedType";

interface FunctionSignatureProps {
  /**
   * The heading ID used for adding heading to table of contents
   */
  id: string;
  /**
   * Table of contents level of the heading
   */
  level?: Heading["level"];
  signatures: ApiSignature[];
}

/**
 * Renders each call or construct signature with its parameters and return
 * value.
 */
export default function FunctionSignature(props: FunctionSignatureProps) {
  return (
    <Stack spacing={2}>
      <SectionHeading id={props.id} level={props.level}>
        {props.signatures.length > 1 ? "Signatures" : "Signature"}
      </SectionHeading>
      {props.signatures.map((signature, index) => (
        <Stack key={index} spacing={2}>
          <CodeBlock language="typescript">{signature.text}</CodeBlock>
          {signature.parameters.length > 0 && (
            <TableContainer sx={{ width: "100%" }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Parameter</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Description</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {signature.parameters.map((parameter) => (
                    <TableRow key={parameter.name}>
                      <TableCell
                        sx={{
                          fontWeight: 700,
                          color: "var(--mui-palette-primary-light)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <Code>
                          {parameter.name}
                          {parameter.required && "*"}
                        </Code>
                      </TableCell>
                      <TableCell>
                        <LinkedType>{parameter.type}</LinkedType>
                      </TableCell>
                      <TableCell>
                        <DocComment text={parameter.description} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
          <Stack spacing={1}>
            <Typography>
              <strong>Returns</strong>{" "}
              <LinkedType>{signature.returns.type}</LinkedType>
            </Typography>
            <DocComment text={signature.returns.description} />
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
