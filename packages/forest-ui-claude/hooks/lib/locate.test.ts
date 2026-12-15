import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  createNpmProject,
  createProject,
  install,
  tempDirPerTest,
  writeJson,
} from "../../tests/utils/project.ts";
import { locateForestUi, packageDir } from "./locate.ts";

/** The current test's temporary folder. */
const temp = tempDirPerTest();

describe("packageDir", () => {
  it("finds a package installed in a parent folder, as Node does", () => {
    install(temp(), "react", "19.2.0");
    /** A workspace of a monorepo project. */
    const workspace = join(temp(), "apps", "web");
    mkdirSync(workspace, { recursive: true });
    expect(packageDir("react", workspace)).toBe(
      join(temp(), "node_modules", "react")
    );
  });

  it("returns null when the package isn't installed", () => {
    expect(packageDir("not-installed-anywhere-xyz", temp())).toBeNull();
  });
});

describe("locateForestUi", () => {
  it("finds the forest-ui submodule from the project or a folder in it", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root } = createProject(temp());
    /** The submodule install. */
    const expected = {
      kind: "submodule",
      packages: { "@forest/ui": join(root, "packages", "forest-ui") },
      protectedDirs: [root],
      repoRoot: root,
    };
    expect(locateForestUi(project)).toEqual(expected);
    mkdirSync(join(project, "src"));
    expect(locateForestUi(join(project, "src"))).toEqual(expected);
  });

  it("includes GeoMap and Form when the submodule has them", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root } = createProject(temp());
    mkdirSync(join(root, "packages", "forest-geomap"));
    mkdirSync(join(root, "packages", "forest-form"));
    expect(locateForestUi(project)?.packages).toEqual({
      "@forest/ui": join(root, "packages", "forest-ui"),
      "@forest/geomap": join(root, "packages", "forest-geomap"),
      "@forest/form": join(root, "packages", "forest-form"),
    });
  });

  it("finds the npm packages, protecting each", () => {
    /** A consumer project with the npm packages. */
    const { project, ui, pluginRoot } = createNpmProject(temp());
    /** The installed `@forest/geomap` package. */
    const geomap = join(project, "node_modules", "@forest", "geomap");
    writeJson(join(geomap, "package.json"), { name: "@forest/geomap" });
    /** The installed `@forest/form` package. */
    const form = join(project, "node_modules", "@forest", "form");
    writeJson(join(form, "package.json"), { name: "@forest/form" });
    expect(locateForestUi(project)).toEqual({
      kind: "npm",
      packages: {
        "@forest/ui": ui,
        "@forest/geomap": geomap,
        "@forest/form": form,
      },
      protectedDirs: [ui, geomap, form, pluginRoot],
    });
  });

  it("prefers the submodule when the project has both", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project } = createProject(temp());
    install(project, "@forest/ui", "2.0.0");
    expect(locateForestUi(project)?.kind).toBe("submodule");
  });

  it("ignores submodules that aren't the forest-ui repo", () => {
    /** A consumer project without the libraries. */
    const project = join(temp(), "app");
    mkdirSync(join(project, ".git"), { recursive: true });
    writeFileSync(join(project, ".gitmodules"), "\tpath = vendor/other\n");
    expect(locateForestUi(project)).toBeNull();
  });

  it("returns null in the forest-ui repo itself", () => {
    /** A consumer project with the forest-ui submodule. */
    const { root } = createProject(temp());
    expect(locateForestUi(root)).toBeNull();
    expect(locateForestUi(join(root, "packages", "forest-ui"))).toBeNull();
  });
});
