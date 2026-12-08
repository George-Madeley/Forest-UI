"use client";
import ErrorBoundary from "@forest/ui/components/ErrorBoundary";
import Button from "@mui/material/Button";
import { useState } from "react";

function Camera() {
  const [broken, setBroken] = useState(false);
  if (broken) throw new Error("The camera feed stopped");

  return (
    <Button color="error" onClick={() => setBroken(true)} variant="outlined">
      Break the camera
    </Button>
  );
}

export default function App() {
  return (
    <ErrorBoundary
      fallback={({ error, reset }) => (
        <Button onClick={reset} variant="contained">
          {error instanceof Error ? error.message : "Error"}: try again
        </Button>
      )}
    >
      <Camera />
    </ErrorBoundary>
  );
}
