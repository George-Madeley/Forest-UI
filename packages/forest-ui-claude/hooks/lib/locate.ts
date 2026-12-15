/**
 * @packageDocumentation
 *
 * Finds how a project gets the forest-ui libraries: from a git submodule of the
 * forest-ui repo, or as npm packages.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

/**
 * The forest-ui libraries as a project has them.
 */
export interface ForestUiInstall {
  kind: "submodule" | "npm";
  /**
   * Folder of each library package the project has, e.g. `@forest/ui` →
   * `<submodule>/packages/forest-ui` or `node_modules/@forest/ui`.
   */
  packages: Partial<
    Record<"@forest/ui" | "@forest/geomap" | "@forest/form", string>
  >;
  /**
   * Folders Claude must not edit: the submodule, or the installed packages.
   */
  protectedDirs: string[];
  /**
   * Root of the submodule's checkout, for git; submodule installs only.
   */
  repoRoot?: string;
}

/**
 * Finds the closest folder, from `dir` up, for which `test` holds.
 *
 * @param dir - Absolute folder to start from.
 * @param test - Check on each folder.
 * @returns The folder, or `null` if none matches.
 */
function findUp(dir: string, test: (dir: string) => boolean): string | null {
  for (let current = dir; ; current = dirname(current)) {
    if (test(current)) return current;
    if (dirname(current) === current) return null;
  }
}

/**
 * @param dir - Absolute folder.
 * @returns Whether `dir` is the root of an forest-ui repo checkout.
 */
function isForestUiRepo(dir: string): boolean {
  return ["forest-ui", "forest-ui-claude"].every((name) =>
    existsSync(join(dir, "packages", name, "package.json"))
  );
}

/**
 * Finds the folder of a package installed for `dir`, looking in each
 * `node_modules` from `dir` up, as Node resolves it.
 *
 * @param name - Package name.
 * @param dir - Absolute folder to resolve from.
 * @returns The package's folder, or `null` if it isn't installed.
 */
export function packageDir(name: string, dir: string): string | null {
  const found = findUp(dir, (current) =>
    existsSync(join(current, "node_modules", name, "package.json"))
  );
  return found && join(found, "node_modules", name);
}

/**
 * Finds the forest-ui submodule among the project's git submodules.
 *
 * @param projectDir - Absolute path of the project.
 * @returns The submodule's root, or `null` if the project has none.
 */
function findSubmodule(projectDir: string): string | null {
  const gitRoot = findUp(projectDir, (dir) => existsSync(join(dir, ".git")));
  if (!gitRoot || !existsSync(join(gitRoot, ".gitmodules"))) return null;
  const paths = readFileSync(join(gitRoot, ".gitmodules"), "utf8").matchAll(
    /^\s*path\s*=\s*(.+?)\s*$/gm
  );
  for (const [, path] of paths) {
    const root = join(gitRoot, path);
    if (existsSync(join(root, "packages", "forest-ui", "package.json")))
      return root;
  }
  return null;
}

/**
 * Finds how the project gets the forest-ui libraries. A submodule wins over npm
 * packages, as the project's path aliases point at it.
 *
 * @param projectDir - Absolute path of the project Claude runs in.
 * @returns The install, or `null` if the project has neither, or is the forest-ui
 *   repo itself.
 */
export function locateForestUi(projectDir: string): ForestUiInstall | null {
  if (findUp(projectDir, isForestUiRepo)) return null;

  const submodule = findSubmodule(projectDir);
  if (submodule) {
    const geomap = join(submodule, "packages", "forest-geomap");
    const form = join(submodule, "packages", "forest-form");
    return {
      kind: "submodule",
      packages: {
        "@forest/ui": join(submodule, "packages", "forest-ui"),
        ...(existsSync(geomap) && { "@forest/geomap": geomap }),
        ...(existsSync(form) && { "@forest/form": form }),
      },
      protectedDirs: [submodule],
      repoRoot: submodule,
    };
  }

  const ui = packageDir("@forest/ui", projectDir);
  if (!ui) return null;
  const geomap = packageDir("@forest/geomap", projectDir);
  const form = packageDir("@forest/form", projectDir);
  return {
    kind: "npm",
    packages: {
      "@forest/ui": ui,
      ...(geomap && { "@forest/geomap": geomap }),
      ...(form && { "@forest/form": form }),
    },
    protectedDirs: [
      ui,
      geomap,
      form,
      packageDir("@forest/ui-claude", projectDir),
    ].filter((dir) => dir !== null),
  };
}
