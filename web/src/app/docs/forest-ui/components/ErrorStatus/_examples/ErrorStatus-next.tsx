"use client";
import ErrorStatus from "@forest/ui/components/ErrorStatus";

// app/error.tsx
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorStatus error={error} fullPage reset={reset} />;
}
