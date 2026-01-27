import createFormatLabel from "@forest-ui/utils/labels";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

const { toLabel } = createFormatLabel();

export default function App() {
  const cases: string[] = [
    "kebab-case",
    "camelCase",
    "PascalCase",
    "snake_case",
    "CONSTANT_CASE",
    "COBOL-CASE",
    "Ada_Case",
  ];

  return (
    <Demo>
      <Grid
        container
        justifyContent="space-between"
        alignItems="start"
        spacing={1}
        sx={{ width: "100%", maxWidth: "400px" }}
      >
        {cases.map((c) => (
          <>
            <Grid size={6} key={`${c}-label`}>
              <Typography>&quot;{c}&quot;:</Typography>
            </Grid>
            <Grid size={6} key={`${c}-value`}>
              <Typography textAlign="end">{toLabel(c).label}</Typography>
            </Grid>
          </>
        ))}
      </Grid>
    </Demo>
  );
}
