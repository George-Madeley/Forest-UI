import createLabelFactory from "@forest/ui/modules/labels";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

const { toLabel } = createLabelFactory();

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
        spacing={1}
        sx={{
          width: "100%",
          maxWidth: "600px",
          alignItems: "start",
          justifyContent: "space-between",
        }}
      >
        {cases.map((c) => (
          <>
            <Grid key={`${c}-label`} size={6}>
              <Typography>&quot;{c}&quot;:</Typography>
            </Grid>
            <Grid key={`${c}-value`} size={6}>
              <Typography sx={{ textAlign: "end" }}>
                {toLabel(c).label}
              </Typography>
            </Grid>
          </>
        ))}
      </Grid>
    </Demo>
  );
}
