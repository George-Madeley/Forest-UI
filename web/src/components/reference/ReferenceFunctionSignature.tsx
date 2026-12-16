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
import ReferenceDocComment from "~/components/reference/ReferenceDocComment";
import ReferenceLinkedType from "~/components/reference/ReferenceLinkedType";
import TocHeading from "~/components/toc/TocHeading";
import { Heading } from "~/contexts/tocContext";
import { ApiSignature } from "~/types/api";

interface ReferenceFunctionSignatureProps {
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
export default function ReferenceFunctionSignature(
  props: ReferenceFunctionSignatureProps
) {
  return (
    <Stack spacing={2}>
      <TocHeading id={props.id} level={props.level}>
        {props.signatures.length > 1 ? "Signatures" : "Signature"}
      </TocHeading>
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
                        <ReferenceLinkedType>
                          {parameter.type}
                        </ReferenceLinkedType>
                      </TableCell>
                      <TableCell>
                        <ReferenceDocComment text={parameter.description} />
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
              <ReferenceLinkedType>
                {signature.returns.type}
              </ReferenceLinkedType>
            </Typography>
            <ReferenceDocComment text={signature.returns.description} />
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
