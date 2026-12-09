"use client";
import ErrorReport from "@forest/ui/components/ErrorReport";

// app/error.tsx
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorReport error={error} fullPage reset={reset} />;
}
