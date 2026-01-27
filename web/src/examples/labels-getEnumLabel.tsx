import createFormatLabel from "@forest-ui/utils/labels";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

const { getEnumLabel } = createFormatLabel();

const ConnectionState = {
  CONNECTION_STATE_UNSPECIFIED: 0,
  CONNECTION_STATE_INACTIVE: 1,
  CONNECTION_STATE_ACCESS_DENIED: 2,
  CONNECTION_STATE_CONNECTING: 3,
  CONNECTION_STATE_CONNECTED: 4,
} as const;

export default function App() {
  const connectionStateLabels = Object.values(getEnumLabel(ConnectionState));

  return (
    <Demo>
      <Grid
        container
        justifyContent="space-between"
        alignItems="start"
        spacing={1}
        sx={{ width: "100%", maxWidth: "800px" }}
      >
        <Grid size={7}>
          <Typography>Key</Typography>
        </Grid>
        <Grid size={1}>
          <Typography textAlign="center">Value</Typography>
        </Grid>
        <Grid size={4}>
          <Typography>Label</Typography>
        </Grid>
        {connectionStateLabels.map(({ label, value, key }) => (
          <>
            <Grid size={7} key={`${key}-key`}>
              <Typography>{key}</Typography>
            </Grid>
            <Grid size={1} key={`${key}-value`}>
              <Typography textAlign="center">{value}</Typography>
            </Grid>
            <Grid size={4} key={`${key}-label`}>
              <Typography>{label}</Typography>
            </Grid>
          </>
        ))}
      </Grid>
    </Demo>
  );
}
