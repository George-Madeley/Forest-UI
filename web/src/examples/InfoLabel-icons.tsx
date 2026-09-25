import InfoLabel from "@forest/ui/components/InfoLabel";
import CloudOffIcon from "@mui/icons-material/CloudOff";
import CloudQueueIcon from "@mui/icons-material/CloudQueue";
import EditIcon from "@mui/icons-material/Edit";
import EditOffIcon from "@mui/icons-material/EditOff";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import FilterAltOffIcon from "@mui/icons-material/FilterAltOff";
import LocationOffIcon from "@mui/icons-material/LocationOff";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <Stack spacing={1}>
        <InfoLabel
          info={<Typography>Info message</Typography>}
          label="Info"
          severity="info"
          slots={{
            infoIcon: <CloudQueueIcon color="info" />,
            infoCancelIcon: <CloudOffIcon color="info" />,
          }}
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>Success message</Typography>}
          label="Success"
          severity="success"
          slots={{
            successIcon: <EditIcon color="success" />,
            successCancelIcon: <EditOffIcon color="success" />,
          }}
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>Warning Message</Typography>}
          label="Warning"
          severity="warning"
          slots={{
            warningIcon: <FilterAltIcon color="warning" />,
            warningCancelIcon: <FilterAltOffIcon color="warning" />,
          }}
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
        <InfoLabel
          info={<Typography>Error Message</Typography>}
          label="Error"
          severity="error"
          slots={{
            errorIcon: <LocationOnIcon color="error" />,
            errorCancelIcon: <LocationOffIcon color="error" />,
          }}
        >
          <TextField fullWidth placeholder="placeholder" />
        </InfoLabel>
      </Stack>
    </Demo>
  );
}
