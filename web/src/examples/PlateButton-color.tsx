import PlateButton from "@forest/ui/components/PlateButton";
import BluetoothIcon from "@mui/icons-material/Bluetooth";
import UsbIcon from "@mui/icons-material/Usb";
import WifiIcon from "@mui/icons-material/Wifi";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <Grid container spacing={2} sx={{ width: "60%", height: "100%" }}>
        <Grid size="grow">
          <PlateButton
            color="error"
            icon={<UsbIcon />}
            sx={{ width: "100%", height: "100%" }}
          >
            <Typography variant="h4">USB</Typography>
          </PlateButton>
        </Grid>
        <Grid size="grow">
          <PlateButton
            color="warning"
            icon={<BluetoothIcon />}
            sx={{ width: "100%", height: "100%" }}
          >
            <Typography variant="h4">Bluetooth</Typography>
          </PlateButton>
        </Grid>
        <Grid size="grow">
          <PlateButton
            color="success"
            icon={<WifiIcon />}
            sx={{ width: "100%", height: "100%" }}
          >
            <Typography variant="h4">Wi-Fi</Typography>
          </PlateButton>
        </Grid>
      </Grid>
    </Demo>
  );
}
