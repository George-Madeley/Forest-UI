/**
 * @packageDocumentation
 *
 * Checks the project's installed versions against the libraries' peer dependencies.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { type ForestUiInstall, packageDir } from "./locate.ts";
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
 * Finds the version of a package installed for `projectDir`, as Node resolves
 * it.
 *
 * @param name - Package name.
 * @param projectDir - Absolute path of the project.
 * @returns Its version, or `null` if it isn't installed.
 */
export function installedVersion(
  name: string,
  projectDir: string
): string | null {
  const dir = packageDir(name, projectDir);
  return (dir && readPackageJson(join(dir, "package.json"))?.version) || null;
}

/**
 * Lists the peer dependencies of `@forest/ui`, of `@forest/geomap` when the
 * project uses Leaflet, and of `@forest/form` when it uses react-hook-form, that
 * are missing or don't satisfy the library's range.
 * Optional peers are only checked when installed.
 *
 * @param projectDir - Absolute path of the project.
 * @param install - The forest-ui libraries the project has.
 * @returns One message per problem.
 */
export function checkPeers(
  projectDir: string,
  install: ForestUiInstall
): string[] {
  const project: PackageJson =
    readPackageJson(join(projectDir, "package.json")) ?? {};
  const projectDeps = { ...project.dependencies, ...project.devDependencies };
  const usesGeoMap = "leaflet" in projectDeps || "react-leaflet" in projectDeps;
  const usesForm = "react-hook-form" in projectDeps;

  return Object.entries(install.packages).flatMap(([library, dir]) => {
    if (library === "@forest/geomap" && !usesGeoMap) return [];
    if (library === "@forest/form" && !usesForm) return [];
    const manifest = readPackageJson(join(dir, "package.json"));
    return Object.entries(manifest?.peerDependencies ?? {}).flatMap(
      ([name, range]) => {
        if (range.startsWith("workspace:") || name.startsWith("@forest/"))
          return [];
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
