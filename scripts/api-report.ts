/**
 * @packageDocumentation
 *
 * Writes an API Extractor report of the public API of every module folder of
 * `@forest/ui` and `@forest/geomap`, next to its source: `Account/Account.api.md`.
 * Reports are committed, so a PR's diff shows every change to the public API,
 * module by module.
 *
 * A module folder is one with an `index.ts` and source files of its own;
 * folders that only re-export others (category barrels) get no report.
 *
 * Reads the declarations in `dist/types`, so build the libraries first.
 *
 * @example
 * ```bash
 * yarn api:report  # update the reports
 * yarn api:check   # fail if a report is out of date (CI)
 * ```
 */

import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";

import {
  Extractor,
  ExtractorConfig,
  ExtractorLogLevel,
} from "@microsoft/api-extractor";
import prettier from "prettier";

/** Library folders, relative to the repo root. */
const libraries = ["packages/forest-ui", "packages/forest-geomap"];

/** Whether to fail on outdated reports instead of updating them. */
const check = process.argv.includes("--check");

/** Repo root. */
const root = path.resolve(import.meta.dirname, "..");

/** Where API Extractor writes, outside the source tree. */
const cache = path.join(root, "node_modules/.cache/api-report");

/**
 * Whether a file is source of its folder's own, rather than its index, a test
 * or a declaration file.
 *
 * @param name - File name.
 * @returns `true` for `.ts` and `.tsx` source files.
 */
function isOwnSource(name: string): boolean {
  return (
    /\.tsx?$/.test(name) &&
    name !== "index.ts" &&
    !name.endsWith(".d.ts") &&
    !/\.test\.tsx?$/.test(name)
  );
}

/**
 * Lists the module folders below `dir`: those with an `index.ts` and source
 * files of their own.
 *
 * @param dir - Absolute folder to search.
 * @returns Absolute folder paths.
 */
function moduleFolders(dir: string): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => {
      /** Absolute path of the child folder. */
      const child = path.join(dir, entry.name);
      /** Names of the child's files. */
      const files = fs.readdirSync(child);
      /** The child, if it is a module folder. */
      const own =
        files.includes("index.ts") && files.some(isOwnSource) ? [child] : [];
      return [...own, ...moduleFolders(child)];
    });
}

/**
 * Lists the reports in a folder and its subfolders.
 *
 * @param dir - Absolute folder to search.
 * @returns Absolute report paths.
 */
function existingReports(dir: string): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".api.md"))
    .map((entry) => path.join(entry.parentPath, entry.name));
}

/**
 * Generates the report of one module folder, and writes or checks it.
 *
 * @param library - Absolute library folder.
 * @param packageName - The library's package name, e.g. `@forest/ui`.
 * @param folder - Absolute module folder under `src`.
 * @returns Whether the report was up to date, or was written.
 */
async function report(
  library: string,
  packageName: string,
  folder: string
): Promise<boolean> {
  /** Module folder relative to `src`. */
  const module = path.relative(path.join(library, "src"), folder);
  /** The committed report. */
  const reportFile = path.join(folder, `${path.basename(folder)}.api.md`);
  /** Report path, relative to the repo root. */
  const reportPath = path.relative(root, reportFile);
  /** Declaration file of the module. */
  const declarations = path.join(library, "dist/types", module, "index.d.ts");
  if (!fs.existsSync(declarations)) {
    console.error(`Missing ${path.relative(root, declarations)}; build first.`);
    return false;
  }

  /** Cache folder of this module's API Extractor output. */
  const output = path.join(cache, path.basename(library), module);
  fs.mkdirSync(output, { recursive: true });

  /** API Extractor settings for this module. */
  const config = ExtractorConfig.prepare({
    configObject: {
      projectFolder: library,
      mainEntryPointFilePath: declarations,
      compiler: {
        overrideTsconfig: {
          compilerOptions: {
            jsx: "react-jsx",
            lib: ["DOM", "ES2023"],
            module: "ESNext",
            moduleResolution: "bundler",
            skipLibCheck: true,
            strict: true,
            target: "ES2022",
          },
          include: ["dist/types/**/*.d.ts"],
        },
      },
      apiReport: {
        enabled: true,
        reportFileName: path.basename(folder),
        reportFolder: output,
        reportTempFolder: output,
      },
      docModel: { enabled: false },
      dtsRollup: { enabled: false },
      tsdocMetadata: { enabled: false },
      newlineKind: "lf",
      messages: {
        compilerMessageReporting: { default: { logLevel: "warning" } },
        extractorMessageReporting: {
          default: { logLevel: "warning" },
          // Modules use types from other folders that they don't re-export.
          "ae-forgotten-export": { logLevel: "none" },
          // The libraries don't use release tags, and ESLint checks TSDoc.
          "ae-missing-release-tag": { logLevel: "none" },
          "ae-undocumented": { logLevel: "none" },
          "ae-unresolved-link": { logLevel: "none" },
        },
        tsdocMessageReporting: { default: { logLevel: "none" } },
      },
    },
    configObjectFullPath: path.join(library, "api-extractor.json"),
    packageJsonFullPath: path.join(library, "package.json"),
  });

  /** Result of the run; its messages are printed below. */
  const result = Extractor.invoke(config, {
    localBuild: true,
    messageCallback: (message) => {
      message.handled = true;
      /** Whether to print it; the script reports report changes itself. */
      const relevant =
        message.logLevel === ExtractorLogLevel.Error ||
        (message.logLevel === ExtractorLogLevel.Warning &&
          !message.messageId.startsWith("console-"));
      if (!relevant) return;
      /** Where the message points, relative to the repo root. */
      const location = message.sourceFilePath
        ? `${path.relative(root, message.sourceFilePath)}:${message.sourceFileLine}: `
        : "";
      console.warn(`${location}${message.text} (${message.messageId})`);
    },
  });
  if (!result.succeeded) {
    console.error(`API Extractor failed for ${reportPath}.`);
    return false;
  }

  /** The report body, from its code block on. */
  const body = fs
    .readFileSync(config.reportTempFilePath, "utf8")
    .replace(/^[\s\S]*?(?=```ts)/, "")
    // Every declaration is @public: the libraries don't use release tags.
    .replace(/^\/\/ @public\n/gm, "")
    .replace(
      /^\/\/ \(No @packageDocumentation comment for this package\)\n/m,
      ""
    )
    .replace(/\n{3,}/g, "\n\n")
    .replace(/```ts\n\n/, "```ts\n")
    .replace(/\n\n```\n*$/, "\n```\n");
  /** The report with this repo's header. */
  const generated = [
    `# API of \`${packageName}/${module.split(path.sep).join("/")}\``,
    "",
    "> Generated by API Extractor. Don't edit it by hand: build the libraries and run `yarn api:report`.",
    "> CI fails when it is out of date. A change here is a change to the public API.",
    "",
    body,
  ].join("\n");
  /** The report as Prettier formats it, so `prettier --check` passes. */
  const formatted = await prettier.format(generated, {
    ...(await prettier.resolveConfig(reportFile)),
    filepath: reportFile,
  });

  /** The committed report, if there is one. */
  const current = fs.existsSync(reportFile)
    ? fs.readFileSync(reportFile, "utf8")
    : undefined;
  if (current === formatted) return true;

  if (!check) {
    fs.writeFileSync(reportFile, formatted);
    console.log(
      `${current === undefined ? "Created" : "Updated"} ${reportPath}`
    );
    return true;
  }

  console.log(
    `${reportPath} is ${current === undefined ? "missing" : "out of date"}. Run \`yarn api:report\` and commit it.`
  );
  /** The generated report, kept for the diff. */
  const generatedFile = path.join(output, "generated.api.md");
  fs.writeFileSync(generatedFile, formatted);
  if (current !== undefined)
    spawnSync(
      "git",
      ["--no-pager", "diff", "--no-index", reportFile, generatedFile],
      { stdio: "inherit" }
    );
  return false;
}

/** A report to generate: the library folder and the module folder. */
type Task = [library: string, folder: string];

/**
 * Generates the given reports in this process.
 *
 * @param tasks - The reports to generate.
 * @returns Whether every report was up to date, or was written.
 */
async function runTasks(tasks: Task[]): Promise<boolean> {
  /** Package names by library folder. */
  const names = new Map<string, string>();
  let ok = true;
  for (const [library, folder] of tasks) {
    if (!names.has(library))
      names.set(
        library,
        JSON.parse(fs.readFileSync(path.join(library, "package.json"), "utf8"))
          .name
      );
    ok = (await report(library, names.get(library) ?? "", folder)) && ok;
  }
  return ok;
}

/**
 * Splits the reports across child processes, since each API Extractor run
 * loads its own TypeScript program and takes about a third of a second.
 *
 * @param tasks - The reports to generate.
 * @returns Whether every child succeeded.
 */
async function runInParallel(tasks: Task[]): Promise<boolean> {
  /** Number of child processes. */
  const count = Math.min(os.availableParallelism(), 8, tasks.length);
  /** Exit codes of the children. */
  const codes = await Promise.all(
    Array.from({ length: count }, (_, index) => {
      /** Every `count`th task, starting at `index`. */
      const chunk = tasks.filter((_, task) => task % count === index);
      return new Promise<number | null>((resolve) =>
        spawn(
          process.execPath,
          [import.meta.filename, ...process.argv.slice(2)],
          {
            env: { ...process.env, API_REPORT_TASKS: JSON.stringify(chunk) },
            stdio: "inherit",
          }
        ).on("exit", resolve)
      );
    })
  );
  return codes.every((code) => code === 0);
}

if (process.env.API_REPORT_TASKS) {
  if (!(await runTasks(JSON.parse(process.env.API_REPORT_TASKS))))
    process.exitCode = 1;
} else {
  /** Every report to generate. */
  const tasks: Task[] = [];
  /** Whether every stale report was removed. */
  let ok = true;
  for (const relative of libraries) {
    /** Absolute library folder. */
    const library = path.join(root, relative);
    /** The library's source folder. */
    const src = path.join(library, "src");
    /** Module folders of the library. */
    const folders = moduleFolders(src);
    tasks.push(...folders.map((folder): Task => [library, folder]));

    /** Reports this run produces. */
    const expected = new Set(
      folders.map((folder) =>
        path.join(folder, `${path.basename(folder)}.api.md`)
      )
    );
    for (const file of existingReports(src)) {
      if (expected.has(file)) continue;
      /** Path of the stale report, relative to the repo root. */
      const stale = path.relative(root, file);
      if (check) {
        console.log(`${stale} has no module. Run \`yarn api:report\`.`);
        ok = false;
      } else {
        fs.rmSync(file);
        console.log(`Removed ${stale}`);
      }
    }
  }
  if (!(await runInParallel(tasks)) || !ok) process.exitCode = 1;
}
