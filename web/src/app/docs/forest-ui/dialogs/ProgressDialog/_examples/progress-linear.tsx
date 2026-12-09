"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";

function CountExample() {
  const dialogs = useDialogs();

  const handleExport = () =>
    dialogs.progress(
      async (report) => {
        // Indeterminate while counting, then determinate once the total is known.
        await new Promise((resolve) => setTimeout(resolve, 1500));
        for (let done = 0; done <= 100; done += 10) {
          report(done);
          await new Promise((resolve) => setTimeout(resolve, 200));
        }
      },
      {
        title: "Exporting records",
        msg: "Counting records...",
        progress: "linear",
      }
    );

  return (
    <Button onClick={handleExport} variant="contained">
      Export records
    </Button>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <CountExample />
    </DialogsProvider>
  );
}
