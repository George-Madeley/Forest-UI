"use client";
import ErrorBoundary from "@forest/ui/components/ErrorBoundary";
import { createRoot } from "react-dom/client";

// @ts-expect-error example module
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <ErrorBoundary fullPage onError={(error) => console.error(error)}>
    <App />
  </ErrorBoundary>
);
