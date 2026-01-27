// Tell TypeScript how to handle imports that include a ?raw query.
// Vite and similar bundlers return the file contents as a string for ?raw.
declare module "*?raw" {
  const content: string;
  export default content;
}
