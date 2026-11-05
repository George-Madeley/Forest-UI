"use client";
import PlateButton from "@forest/ui/components/PlateButton";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

export default function App() {
  return (
    <Grid container spacing={2} sx={{ width: "100%", height: "100%" }}>
      <Grid size="grow">
        <PlateButton
          icon={<AccessTimeFilledIcon />}
          sx={{ width: "100%", height: "100%" }}
        >
          <Typography variant="h4">Normal</Typography>
        </PlateButton>
      </Grid>
      <Grid size="grow">
        <PlateButton
          disabled
          icon={<AccessTimeFilledIcon />}
          sx={{ width: "100%", height: "100%" }}
        >
          <Typography variant="h4">Disabled</Typography>
        </PlateButton>
      </Grid>
      <Grid size="grow">
        <PlateButton
          icon={<AccessTimeFilledIcon />}
          loading
          sx={{ width: "100%", height: "100%" }}
        >
          <Typography variant="h4">Loading</Typography>
        </PlateButton>
      </Grid>
    </Grid>
  );
}
