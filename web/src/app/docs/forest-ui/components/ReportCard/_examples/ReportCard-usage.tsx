"use client";
import ReportCard from "@forest/ui/components/ReportCard";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import Button from "@mui/material/Button";

export default function App() {
  return (
    <ReportCard
      actions={<Button variant="contained">View devices</Button>}
      icon={<CloudDoneIcon fontSize="large" />}
      message="All 12 cameras are updated to the latest firmware."
      seed={0.3}
      title="Update complete"
    />
  );
}
