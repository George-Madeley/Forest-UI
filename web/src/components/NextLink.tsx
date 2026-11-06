"use client";

// In server components, Next 16 resolves `next/link` to a server-only wrapper
// that can't be passed to client components (e.g. MUI's `component` prop).
// Importing it through this client module keeps it a client reference.
export { default } from "next/link";
