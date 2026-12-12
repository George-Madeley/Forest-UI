/**
 * @packageDocumentation
 *
 * Type-checks a library's hand-written declaration files (`src/**\/*.d.ts`,
 * such as the `*Overrides.d.ts` theme augmentations). The library's tsconfig
 * sets `skipLibCheck`, which skips every `.d.ts`, so a broken import in one
 * would otherwise go unnoticed and its types silently become `any`. Other
 * declaration files, such as those of dependencies, stay unchecked.
 *
 * @example
 * ```bash
 * node ../../scripts/check-declarations.ts
 * ```
 */

import path from "node:path";
import process from "node:process";

import ts from "typescript";

/** The library's folder: the working directory. */
const root = process.cwd();
/** The library's source folder. */
const src = path.join(root, "src") + path.sep;

/** The library's compiler options and files. */
const { config } = ts.readConfigFile(
  path.join(root, "tsconfig.app.json"),
  ts.sys.readFile
);
/** The parsed tsconfig. */
const parsed = ts.parseJsonConfigFileContent(config, ts.sys, root);
/** The program, with declaration files checked. */
const program = ts.createProgram(parsed.fileNames, {
  ...parsed.options,
  skipLibCheck: false,
  noEmit: true,
});

/** Errors in the library's own declaration files. */
const errors = program
  .getSourceFiles()
  .filter(
    (file) => file.fileName.startsWith(src) && file.fileName.endsWith(".d.ts")
  )
  .flatMap((file) => [
    ...program.getSyntacticDiagnostics(file),
    ...program.getSemanticDiagnostics(file),
  ]);

if (errors.length > 0) {
  console.error(
    ts.formatDiagnosticsWithColorAndContext(errors, {
      getCanonicalFileName: (name) => name,
      getCurrentDirectory: () => root,
      getNewLine: () => "\n",
    })
  );
  process.exit(1);
}
