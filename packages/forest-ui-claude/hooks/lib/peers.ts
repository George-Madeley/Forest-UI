/**
 * @packageDocumentation
 *
 * Checks the project's installed versions against the libraries' peer dependencies.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { satisfies } from "./semver.ts";

/**
 * The fields of a `package.json` the hooks read.
 */
interface PackageJson {
  version?: string;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  peerDependenciesMeta?: Record<string, { optional?: boolean }>;
}

/**
 * @param path - Absolute path of a JSON file.
 * @returns Its contents, or `null` if missing or invalid.
 */
function readPackageJson(path: string): PackageJson | null {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return null;
  }
}

/**
 * Finds the version of a package installed for `projectDir`, looking in each
 * `node_modules` from the project up, as Node resolves it.
 *
 * @param name - Package name.
 * @param projectDir - Absolute path of the project.
 * @returns Its version, or `null` if it isn't installed.
 */
export function installedVersion(
  name: string,
  projectDir: string
): string | null {
  for (let dir = projectDir; ; dir = dirname(dir)) {
    const version = readPackageJson(
      join(dir, "node_modules", name, "package.json")
    )?.version;
    if (version) return version;
    if (dirname(dir) === dir) return null;
  }
}

/**
 * Lists the peer dependencies of `@forest/ui`, and of `@forest/geomap` when the
 * project uses Leaflet, that are missing or don't satisfy the library's range.
 * Optional peers are only checked when installed.
 *
 * @param projectDir - Absolute path of the project.
 * @param root - Absolute path of the forest-ui repo.
 * @returns One message per problem.
 */
export function checkPeers(projectDir: string, root: string): string[] {
  const project: PackageJson =
    readPackageJson(join(projectDir, "package.json")) ?? {};
  const projectDeps = { ...project.dependencies, ...project.devDependencies };
  const libraries: [library: string, folder: string][] = [
    ["@forest/ui", "forest-ui"],
  ];
  if ("leaflet" in projectDeps || "react-leaflet" in projectDeps)
    libraries.push(["@forest/geomap", "forest-geomap"]);

  return libraries.flatMap(([library, folder]) => {
    const manifest = readPackageJson(
      join(root, "packages", folder, "package.json")
    );
    return Object.entries(manifest?.peerDependencies ?? {}).flatMap(
      ([name, range]) => {
        if (range.startsWith("workspace:")) return [];
        const version = installedVersion(name, projectDir);
        if (!version)
          return manifest?.peerDependenciesMeta?.[name]?.optional
            ? []
            : [`${library} needs ${name}@${range}, which isn't installed.`];
        return satisfies(version, range)
          ? []
          : [`${library} needs ${name}@${range}, but ${version} is installed.`];
      }
    );
  });
}
