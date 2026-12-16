import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import { dependencies as forestFormDependencies } from "~/gen/deps/forestFormDeps";
import { dependencies as forestGeoMapDependencies } from "~/gen/deps/forestGeoMapDeps";
import { dependencies as forestUiDependencies } from "~/gen/deps/forestUiDeps";
import { ApiLibraryId } from "~/utils/api";

/**
 * Third-party dependencies of each library source file.
 */
const dependencies: Record<
  ApiLibraryId,
  Record<string, Record<string, string>>
> = {
  ui: forestUiDependencies,
  geomap: forestGeoMapDependencies,
  form: forestFormDependencies,
};

interface ReferenceDependencyTableProps {
  library: ApiLibraryId;
  /**
   * Library source files, relative to the library `src`.
   */
  file: string | string[];
}

export default function ReferenceDependencyTable(
  props: ReferenceDependencyTableProps
) {
  const fileDeps: Record<string, string> = [props.file]
    .flat()
    .reduce(
      (acc, curr) => ({ ...acc, ...dependencies[props.library][curr] }),
      {} as Record<string, string>
    );

  const depEntries = Object.entries(fileDeps);

  if (depEntries.length === 0) return <Typography>No Dependencies</Typography>;

  return (
    <TableContainer sx={{ width: "100%" }}>
      <Table size="medium">
        <TableHead>
          <TableRow>
            <TableCell>Dependency</TableCell>
            <TableCell>Version</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {depEntries
            .toSorted((entryA, entryB) => (entryA[0] < entryB[0] ? -1 : 1))
            .map(([dep, version]) => (
              <TableRow key={dep}>
                <TableCell
                  sx={{
                    fontWeight: 700,
                    color: "var(--mui-palette-primary-light)",
                  }}
                >
                  <Code>{dep}</Code>
                </TableCell>
                <TableCell>
                  <Code>{version}</Code>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
