"use client"; // Error boundaries must be Client Components

import ErrorReport from "@forest/ui/components/ErrorReport";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main>
      <ErrorReport error={error} fullPage reset={reset} />
    </main>
  );
}
