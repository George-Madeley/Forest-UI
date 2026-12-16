import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer, {
  TableContainerProps,
} from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";

import Code from "~/components/code/Code";
import TocHeading from "~/components/toc/TocHeading";
import { Heading } from "~/contexts/tocContext";

/**
 * CSS class descriptor object
 */
interface CssClassDescriptor {
  /**
   * The name of the class
   */
  name: string;
  /**
   * The description of the class
   */
  description: ReactNode;
}

/**
 * CssClasses props
 */
interface ReferenceCssClassesTableProps extends TableContainerProps {
  /**
   * The component ID used for adding heading to table of contents
   */
  id: string;
  /**
   * The name of the component (i.e., ForestIconStatus)
   */
  componentName: string;
  /**
   * The list of SS class descriptors
   */
  cssClasses: CssClassDescriptor[];
  hideHeading?: boolean;
  /**
   * Table of contents level of the heading
   */
  level?: Heading["level"];
}

/**
 * Renders a table describing each class for the associated component
 */
export default function ReferenceCssClassesTable({
  id,
  cssClasses,
  componentName,
  hideHeading,
  level,
  ...tableContainerProps
}: ReferenceCssClassesTableProps) {
  return (
    <Stack spacing={2}>
      {!hideHeading && (
        <TocHeading id={id} level={level}>
          CSS Classes
        </TocHeading>
      )}
      <Typography>
        A list of classes applied to the component (and its child components)
        along with their description.
      </Typography>
      <TableContainer {...tableContainerProps}>
        <Table sx={{ width: "100%" }}>
          <TableHead>
            <TableRow>
              <TableCell>Class name</TableCell>
              <TableCell>Rule name</TableCell>
              <TableCell>Description</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cssClasses.map((cssClass) => (
              <TableRow key={cssClass.name}>
                <TableCell
                  sx={{
                    fontWeight: 700,
                    color: "var(--mui-palette-primary-light)",
                  }}
                >
                  <Code>
                    .{componentName}-{cssClass.name}
                  </Code>
                </TableCell>
                <TableCell>
                  <Code>{cssClass.name}</Code>
                </TableCell>
                <TableCell>{cssClass.description}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
