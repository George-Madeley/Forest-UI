import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "fs";
import { dirname, join, parse, posix, relative, resolve, sep } from "path";
import precinct from "precinct";
import prettier from "prettier";
import { fileURLToPath } from "url";

type DependencyVersions = Record<string, string>;

type DependencyMap = Record<string, DependencyVersions | null>;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Recursively find all JavaScript/TypeScript files in a directory
 */
function findSourceFiles(dir: string, fileList: string[] = []): string[] {
  const files = readdirSync(dir);

  files.forEach((file) => {
    const filePath = join(dir, file);
    const stat = statSync(filePath);

    if (stat.isDirectory()) {
      // Skip node_modules and common build directories
      if (!["node_modules", "dist", "build", ".git"].includes(file)) {
        findSourceFiles(filePath, fileList);
      }
    } else if (/\.(tsx?|jsx?)$/.test(file)) {
      fileList.push(filePath);
    }
  });

  return fileList;
}

/**
 * Get all dependencies from a file, including transitive internal dependencies
 */
function getDeepDependencies(
  filePath: string,
  rootDir: string,
  visited = new Set<string>()
): Set<string> {
  const allDeps = new Set<string>();

  // Avoid circular dependencies
  if (visited.has(filePath)) {
    return allDeps;
  }
  visited.add(filePath);

  try {
    const content = readFileSync(filePath, "utf8");
    const dependencies = precinct(content, {
      type: "tsx",
    });

    dependencies.forEach((dep: string) => {
      // Check if it's a third-party dependency (doesn't start with . or /)
      if (!dep.startsWith(".") && !dep.startsWith("/")) {
        // Extract the package name (handle scoped packages like @org/package)
        const packageName = dep.startsWith("@")
          ? dep.split("/").slice(0, 2).join("/")
          : dep.split("/")[0];
        allDeps.add(packageName);
      } else {
        // It's a local import - resolve and recursively analyze
        const resolvedPath = resolveLocalImport(dep, filePath);
        if (resolvedPath && existsSync(resolvedPath)) {
          const nestedDeps = getDeepDependencies(
            resolvedPath,
            rootDir,
            visited
          );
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
 * Resolve a local import to its actual file path
 */
function resolveLocalImport(
  importPath: string,
  fromFile: string
): string | null {
  const fromDir = dirname(fromFile);
  const resolvedPath = resolve(fromDir, importPath);

  // Try different extensions if no extension provided
  const extensions = [
    "",
    ".ts",
    ".tsx",
    ".js",
    ".jsx",
    "/index.ts",
    "/index.tsx",
    "/index.js",
    "/index.jsx",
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
 * Load package.json and extract dependency versions
 */
function loadPackageVersions(rootDir: string): DependencyVersions {
  const packageJsonPath = join(rootDir, "package.json");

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
 * Main function to analyze dependencies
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
    const relativePath = relative(targetDir, filePath).replaceAll(
      sep,
      posix.sep
    );
    const dependencies = getDeepDependencies(filePath, rootDir);

    const depsWithVersions: DependencyVersions = {};
    dependencies.forEach((dep) => {
      depsWithVersions[dep] = packageVersions[dep] || "unknown";
    });

    result[relativePath] = Object.keys(depsWithVersions)
      ? depsWithVersions
      : null;
  });

  return result;
}

/**
 * Find the directory containing package.json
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

const targetDir = process.argv[2] || "./src";

console.log(`Analyzing dependencies in: ${targetDir}\n`);

try {
  const result = analyzeDependencies(targetDir);

  const depsDir = join(__dirname, "..", "src", "gen", "deps");
  if (existsSync(depsDir)) rmSync(depsDir, { recursive: true, force: true });
  mkdirSync(depsDir, { recursive: true });

  const packageFile = await prettier.format(
    `export const dependencies = ${JSON.stringify(result)} as const;`,
    { parser: "babel-ts" }
  );
  writeFileSync(join(depsDir, "forestUiDeps.ts"), packageFile, "utf-8");

  console.log("Done!");
} catch (error) {
  console.error("Error:", error);
  process.exit(1);
}
