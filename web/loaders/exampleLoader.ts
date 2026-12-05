import { readFileSync } from "fs";
import { extname, join } from "path";

/**
 * The parts of webpack's loader context this loader uses.
 */
interface LoaderContext {
  /** Absolute path of the file being loaded. */
  resourcePath: string;
  /** Absolute path of the web workspace. */
  rootContext: string;
}

/**
 * Highlighting language of an example, by its file extension. JavaScript files
 * use the TSX grammar, a superset of theirs, as CodeBlock registers no
 * JavaScript one.
 */
const languages: Record<string, string> = {
  ".js": "tsx",
  ".jsx": "tsx",
  ".mjs": "tsx",
  ".cjs": "tsx",
};

/**
 * Webpack loader for `?example` imports of docs examples: the module's default
 * export renders the example in a `CodePreview` with its source, read from disk
 * so nothing other loaders add to the module ends up in the shown code. The
 * code is highlighted in the language its file extension names.
 *
 * Node runs this file directly, stripping its types, so it may only use
 * erasable TypeScript syntax.
 *
 * @param this - The loader context.
 * @returns The module's source.
 */
export default function exampleLoader(this: LoaderContext): string {
  const source = readFileSync(this.resourcePath, "utf8");
  const codePreview = join(this.rootContext, "src/components/code/CodePreview");
  const extension = extname(this.resourcePath);
  const language = languages[extension] ?? extension.slice(1);
  return [
    'import { createElement } from "react";',
    `import CodePreview from ${JSON.stringify(codePreview)};`,
    `import Component from ${JSON.stringify(this.resourcePath)};`,
    `export const code = ${JSON.stringify(source)};`,
    "export default function Example() {",
    `  return createElement(CodePreview, { code, language: ${JSON.stringify(language)} }, createElement(Component));`,
    "}",
  ].join("\n");
}
