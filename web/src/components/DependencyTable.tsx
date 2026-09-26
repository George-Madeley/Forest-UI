import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import { dependencies } from "~/gen/deps/forestUiDeps";

type File = keyof typeof dependencies;

interface DependencyTableProps {
  file: File | File[];
}

export default function DependencyTable(props: DependencyTableProps) {
  const fileDeps: Record<string, string> = Array.isArray(props.file)
    ? props.file.reduce(
        (acc, curr) => ({
          ...acc,
          ...dependencies[curr],
        }),
        {} as Record<string, string>
      )
    : dependencies[props.file];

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
