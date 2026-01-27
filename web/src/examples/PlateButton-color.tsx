import PlateButton from "@forest-ui/components/PlateButton";
import BluetoothIcon from "@mui/icons-material/Bluetooth";
import UsbIcon from "@mui/icons-material/Usb";
import WifiIcon from "@mui/icons-material/Wifi";
import Grid from "@mui/material/Grid";

import Demo from "./Demo";
import Typography from "@mui/material/Typography";

export default function App() {
  return (
    <Demo>
      <Grid container sx={{ width: "60%", height: "100%" }} spacing={2}>
        <Grid size="grow">
          <PlateButton color="error" Icon={UsbIcon}>
            <Typography variant="h4">USB</Typography>
          </PlateButton>
        </Grid>
        <Grid size="grow">
          <PlateButton color="warning" Icon={BluetoothIcon}>
            <Typography variant="h4">Bluetooth</Typography>
          </PlateButton>
        </Grid>
        <Grid size="grow">
          <PlateButton color="success" Icon={WifiIcon}>
            <Typography variant="h4">Wi-Fi</Typography>
          </PlateButton>
        </Grid>
      </Grid>
    </Demo>
  );
}
