"use client";
import ErrorStatus from "@forest/ui/components/ErrorStatus";
import { useState } from "react";

const error = new Error("Could not read the camera's settings");

export default function App() {
  const [attempts, setAttempts] = useState(0);

  return (
    <ErrorStatus
      error={error}
      message={`Tried ${attempts + 1} time${attempts ? "s" : ""}.`}
      reset={() => setAttempts(attempts + 1)}
      showDetails
    />
  );
}
