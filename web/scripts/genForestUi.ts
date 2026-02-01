/**
 * This script generates the Forest-UI source code for the web examples. It also
 * performs some tweaks/fixes to ensure that React is imported correctly.
 */

import { execSync } from "child_process";
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "fs";
import { dirname, join, relative } from "path";
import prettier from "prettier";
import { fileURLToPath } from "url";

interface SandpackFile {
  code: string;
  hidden?: boolean;
  active?: boolean;
  readOnly?: boolean;
}

type SandpackFiles = Record<string, string | SandpackFile>;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

try {
  console.log("Changing directory to forest-ui");
  const forestUiDir = join(__dirname, "..", "..", "packages", "forest-ui");
  process.chdir(forestUiDir);

  console.log("Building");
  execSync("yarn build", { stdio: "inherit" });

  console.log("Changing directory to web");
  const webDir = join(__dirname, "..");
  process.chdir(webDir);

  const genDir = join(__dirname, "..", "src", "gen", "forest-ui");
  if (existsSync(genDir)) rmSync(genDir, { recursive: true, force: true });
  mkdirSync(genDir, { recursive: true });

  console.log("Copying build files");
  cpSync(join(forestUiDir, "dist"), genDir, { recursive: true });

  console.log("Copying package.json");
  cpSync(join(forestUiDir, "package.json"), join(genDir, "package.json"));

  const sourceFiles: string[] = [];
  const reactImport = `import React from "react";\n`;
  const jsExts = [".js", ".cjs", ".mjs"];

  async function walk(currentDir: string) {
    console.log(`walking ${currentDir}...`);
    const entries = readdirSync(currentDir);

    for (const entry of entries) {
      const fullPath = join(currentDir, entry);
      const stats = statSync(fullPath);
      const relativePath = relative(genDir, fullPath);

      if (stats.isDirectory()) {
        // We create a package.json for each sub-directory of the @forest/ui lib.
        // This is because sandpack doesn't uses the root package.json's
        // `exports` or `files` properties; only `main`. Therefore, to perform
        // direct imports to get the default exports, each subdirectory needs
        // its own package.json
        const packageFile = await prettier.format(
          JSON.stringify({
            name: `@forest/ui/${relativePath}`,
            type: "module",
            main: "index.js",
            types: "index.d.ts",
          }),
          { parser: "json" }
        );
        writeFileSync(join(fullPath, "package.json"), packageFile, "utf-8");
        sourceFiles.push(join(relativePath, "package.json"));
        await walk(fullPath);
      } else {
        jsExts.forEach((jsExt) => {
          if (fullPath.endsWith(jsExt) && !fullPath.endsWith(`.d${jsExt}`)) {
            // we add the `React` import to each source file as Sandpack requires
            // it (despite other builders like Vite not requiring it)
            let sourceContent = readFileSync(fullPath, "utf-8");
            sourceContent = sourceContent.startsWith(reactImport)
              ? sourceContent
              : reactImport + sourceContent;
            writeFileSync(fullPath, sourceContent, "utf-8");
            sourceFiles.push(relativePath);
          }
        });
      }
    }
  }

  await walk(genDir);

  const imports = sourceFiles.reduce<string>(
    (acc: string, curr: string) =>
      acc +
      `import ${curr.replaceAll(/(\/|\\|\.)/gm, "_")}_raw from "./${curr.replaceAll("\\", "/").replace(/(\.json|\.js)/gm, "")}?raw";\n`,
    ""
  );

  const files = sourceFiles.reduce<SandpackFiles>(
    (acc: SandpackFiles, curr: string) => {
      const file: SandpackFile = {
        hidden: true,
        readOnly: true,
        code: `${curr.replaceAll(/(\/|\\|\.)/gm, "_")}_raw`,
      };
      return {
        ...acc,
        [`/node_modules/@forest/ui/${curr.replaceAll("\\", "/")}`]: file,
      };
    },
    {}
  );

  const packageFile = await prettier.format(
    `${imports}\nexport const sandpackImports = ${JSON.stringify(files).replaceAll(/"code":\s*"(.*?)"/g, "code: $1")} as const;`,
    { parser: "babel-ts" }
  );
  writeFileSync(join(genDir, "package.ts"), packageFile, "utf-8");

  console.log("Done!");
} catch (error) {
  console.error("Error:", error);
}
