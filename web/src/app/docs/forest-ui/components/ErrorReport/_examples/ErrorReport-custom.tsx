"use client";
import ErrorReport from "@forest/ui/components/ErrorReport";
import RouterIcon from "@mui/icons-material/Router";
import Button from "@mui/material/Button";

export default function App() {
  return (
    <ErrorReport
      actions={<Button variant="outlined">Reconnect</Button>}
      code={503}
      icon={<RouterIcon fontSize="large" />}
      message="The camera is not responding. Check that it is powered and connected."
      showBack={false}
      title="Camera offline"
    />
  );
}
