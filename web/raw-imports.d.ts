// Tell TypeScript how to handle imports that include a ?raw query.
// Vite and similar bundlers return the file contents as a string for ?raw.
declare module "*?raw" {
  const content: string;
  export default content;
}

// A docs example rendered in a CodePreview with its source; see
// loaders/exampleLoader.ts.
declare module "*?example" {
  import type { JSX } from "react";

  export const code: string;
  export default function Example(): JSX.Element;
}
