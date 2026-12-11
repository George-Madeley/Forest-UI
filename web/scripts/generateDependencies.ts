import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "fs";
import { dirname, join, parse, posix, relative, resolve, sep } from "path";
import precinct from "precinct";
import prettier from "prettier";

/**
 * Maps dependency package names to their version strings from package.json.
 */
type DependencyVersions = Record<string, string>;

/**
 * Maps source file paths to resolved third-party dependencies and versions.
 * A null value means no third-party dependencies were found for that file.
 */
type DependencyMap = Record<string, DependencyVersions | null>;

/**
 * Recursively finds all JavaScript/TypeScript source files in a directory.
 *
 * @param dir - The directory to traverse.
 * @param fileList - Accumulator for recursive calls.
 * @returns Absolute paths to matching source files.
 */
function findSourceFiles(dir: string, fileList: string[] = []): string[] {
  const files = readdirSync(dir);

  files.forEach((file) => {
    const filePath = join(dir, file);
    const stat = statSync(filePath);

    if (stat.isDirectory()) {
      if (!["node_modules", "dist", "build", ".git", ".next"].includes(file)) {
        findSourceFiles(filePath, fileList);
      }
    } else if (/\.(tsx?|jsx?)$/.test(file) && !/\.test\./.test(file)) {
      fileList.push(filePath);
    }
  });

  return fileList;
}

/**
 * Resolves a relative/local import to a concrete file path by trying common
 * TS/JS file and index-file patterns.
 *
 * @param importPath - The import path as written in code.
 * @param fromFile - The file that contains the import.
 * @returns Absolute resolved path, or null if unresolved.
 */
function resolveLocalImport(
  importPath: string,
  fromFile: string
): string | null {
  const fromDir = dirname(fromFile);
  const resolvedPath = resolve(fromDir, importPath);

  const extensions = [
    "",
    ".ts",
    ".tsx",
    ".js",
    ".jsx",
    ".mjs",
    ".cjs",
    "/index.ts",
    "/index.tsx",
    "/index.js",
    "/index.jsx",
    "/index.mjs",
    "/index.cjs",
  ];

  for (const ext of extensions) {
    const testPath = resolvedPath + ext;
    if (existsSync(testPath) && statSync(testPath).isFile()) {
      return testPath;
    }
  }

  return null;
}

/**
 * Recursively gathers all third-party dependencies used by a file,
 * including dependencies used by transitive local imports.
 *
 * @param filePath - File to analyze.
 * @param visited - Internal cycle guard for circular imports.
 * @returns Set of package names.
 */
function getDeepDependencies(
  filePath: string,
  visited = new Set<string>()
): Set<string> {
  const allDeps = new Set<string>();

  if (visited.has(filePath)) {
    return allDeps;
  }
  visited.add(filePath);

  try {
    const content = readFileSync(filePath, "utf8");
    // Parsed as `.ts` unless JSX, where `<V>(value: V) =>` reads as a tag.
    const dependencies = precinct(content, {
      type: /\.[jt]sx$/.test(filePath) ? "tsx" : "ts",
    });

    dependencies.forEach((dep: string) => {
      if (!dep.startsWith(".") && !dep.startsWith("/")) {
        const packageName = dep.startsWith("@")
          ? dep.split("/").slice(0, 2).join("/")
          : dep.split("/")[0];

        allDeps.add(packageName);
      } else {
        const resolvedPath = resolveLocalImport(dep, filePath);
        if (resolvedPath && existsSync(resolvedPath)) {
          const nestedDeps = getDeepDependencies(resolvedPath, visited);
          nestedDeps.forEach((nestedDep) => allDeps.add(nestedDep));
        }
      }
    });
  } catch (error) {
    console.error(`Error analyzing ${filePath}:`, error);
  }

  return allDeps;
}

/**
 * Loads package versions from dependencies/devDependencies/peerDependencies.
 *
 * @param packageRoot - Directory containing package.json.
 * @returns Package name -> version map.
 */
function loadPackageVersions(packageRoot: string): DependencyVersions {
  const packageJsonPath = join(packageRoot, "package.json");

  if (!existsSync(packageJsonPath)) {
    console.warn("Warning: package.json not found");
    return {};
  }

  const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8"));
  return {
    ...packageJson.dependencies,
    ...packageJson.devDependencies,
    ...packageJson.peerDependencies,
  };
}

/**
 * Finds nearest package root by walking up the directory tree until package.json.
 *
 * @param startDir - Starting location for upward search.
 * @returns Absolute package root path or null.
 */
function findPackageJsonDir(startDir: string): string | null {
  let currentDir = startDir;

  while (currentDir !== parse(currentDir).root) {
    if (existsSync(join(currentDir, "package.json"))) {
      return currentDir;
    }
    currentDir = dirname(currentDir);
  }

  return null;
}

/**
 * Builds a dependency map for all source files in targetDir.
 *
 * @param targetDir - Directory to analyze.
 * @returns Source-file keyed dependency graph with versions.
 */
function analyzeDependencies(targetDir: string): DependencyMap {
  const absoluteDir = resolve(targetDir);
  const rootDir = findPackageJsonDir(absoluteDir);

  if (!rootDir) {
    throw new Error(
      "Could not find package.json in current or parent directories"
    );
  }

  const packageVersions = loadPackageVersions(rootDir);
  const sourceFiles = findSourceFiles(absoluteDir);
  const result: DependencyMap = {};

  console.log(`Analyzing ${sourceFiles.length} files...\n`);

  sourceFiles.forEach((filePath) => {
    const relativePath = relative(absoluteDir, filePath).replaceAll(
      sep,
      posix.sep
    );
    const dependencies = getDeepDependencies(filePath);

    const depsWithVersions: DependencyVersions = {};
    dependencies.forEach((dep) => {
      depsWithVersions[dep] = packageVersions[dep] || "unknown";
    });

    result[relativePath] =
      Object.keys(depsWithVersions).length > 0 ? depsWithVersions : {};
  });

  return result;
}

/**
 * Runs dependency analysis and writes generated output to
 * src/gen/deps/<id>Deps.ts.
 *
 * @param appRoot - Absolute path to the Next.js app root.
 * @param targetDir - Source directory to analyze.
 * @param id - Prefix of the generated file, e.g. `forestUi`.
 */
export async function generateDependencies(
  appRoot: string,
  targetDir: string,
  id: string
): Promise<void> {
  console.log(`Analyzing dependencies in: ${targetDir}\n`);

  const result = analyzeDependencies(targetDir);

  const depsDir = join(appRoot, "src", "gen", "deps");
  mkdirSync(depsDir, { recursive: true });

  const output = await prettier.format(
    `export const dependencies = ${JSON.stringify(result)} as const;`,
    { parser: "babel-ts" }
  );

  writeFileSync(join(depsDir, `${id}Deps.ts`), output, "utf-8");
  console.log("✅ Dependency analysis complete");
}
