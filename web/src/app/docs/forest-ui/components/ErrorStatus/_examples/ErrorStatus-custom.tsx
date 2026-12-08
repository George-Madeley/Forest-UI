"use client";
import ErrorStatus from "@forest/ui/components/ErrorStatus";
import RouterIcon from "@mui/icons-material/Router";
import Button from "@mui/material/Button";

export default function App() {
  return (
    <ErrorStatus
      actions={<Button variant="outlined">Reconnect</Button>}
      code={503}
      icon={<RouterIcon fontSize="large" />}
      message="The camera is not responding. Check that it is powered and connected."
      showBack={false}
      title="Camera offline"
    />
  );
}
