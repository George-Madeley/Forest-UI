import { mkdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  createProject,
  install,
  submoduleInstall,
  tempDirPerTest,
  writeJson,
} from "../../tests/utils/project.ts";
import { checkPeers, installedVersion } from "./peers.ts";

/** The current test's temporary folder. */
const temp = tempDirPerTest();

describe("installedVersion", () => {
  it("finds a package installed in a parent folder, as Node does", () => {
    install(temp(), "react", "19.2.0");
    /** A workspace of a monorepo project. */
    const workspace = join(temp(), "apps", "web");
    mkdirSync(workspace, { recursive: true });
    expect(installedVersion("react", workspace)).toBe("19.2.0");
  });

  it("prefers the closest install", () => {
    install(temp(), "react", "18.3.1");
    /** A workspace of a monorepo project. */
    const workspace = join(temp(), "apps", "web");
    install(workspace, "react", "19.2.0");
    expect(installedVersion("react", workspace)).toBe("19.2.0");
  });

  it("returns null when the package isn't installed", () => {
    expect(installedVersion("not-installed-anywhere-xyz", temp())).toBeNull();
  });
});

describe("checkPeers", () => {
  /** Gives the forest-ui repo the peers of its two libraries. */
  function writeLibraries(root: string): void {
    writeJson(join(root, "packages", "forest-ui", "package.json"), {
      peerDependencies: {
        react: "^19.1",
        "@mui/material": "^9.4",
        next: "^16",
      },
      peerDependenciesMeta: { next: { optional: true } },
    });
    writeJson(join(root, "packages", "forest-geomap", "package.json"), {
      peerDependencies: { "@forest/ui": "workspace:^2.0.0", leaflet: "^1.9" },
    });
    writeJson(join(root, "packages", "forest-form", "package.json"), {
      peerDependencies: {
        "@forest/ui": "workspace:^",
        "react-hook-form": "^7.88.0",
      },
    });
  }

  it("reports nothing when every peer is satisfied", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root } = createProject(temp());
    writeLibraries(root);
    writeJson(join(project, "package.json"), {});
    install(project, "react", "19.2.0");
    install(project, "@mui/material", "9.4.1");
    expect(checkPeers(project, submoduleInstall(root))).toEqual([]);
  });

  it("reports missing required peers and versions out of range", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root } = createProject(temp());
    writeLibraries(root);
    writeJson(join(project, "package.json"), {});
    install(project, "react", "18.3.1");
    expect(checkPeers(project, submoduleInstall(root))).toEqual([
      "@forest/ui needs react@^19.1, but 18.3.1 is installed.",
      "@forest/ui needs @mui/material@^9.4, which isn't installed.",
    ]);
  });

  it("checks optional peers only when installed", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root } = createProject(temp());
    writeLibraries(root);
    writeJson(join(project, "package.json"), {});
    install(project, "react", "19.2.0");
    install(project, "@mui/material", "9.4.1");
    install(project, "next", "15.0.0");
    expect(checkPeers(project, submoduleInstall(root))).toEqual([
      "@forest/ui needs next@^16, but 15.0.0 is installed.",
    ]);
  });

  it("checks GeoMap's peers only when the project uses Leaflet", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root } = createProject(temp());
    writeLibraries(root);
    install(project, "react", "19.2.0");
    install(project, "@mui/material", "9.4.1");
    install(project, "leaflet", "1.8.0");

    writeJson(join(project, "package.json"), {});
    expect(checkPeers(project, submoduleInstall(root))).toEqual([]);

    writeJson(join(project, "package.json"), {
      devDependencies: { "react-leaflet": "^5" },
    });
    expect(checkPeers(project, submoduleInstall(root))).toEqual([
      "@forest/geomap needs leaflet@^1.9, but 1.8.0 is installed.",
    ]);
  });

  it("checks Form's peers only when the project uses react-hook-form", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root } = createProject(temp());
    writeLibraries(root);
    install(project, "react", "19.2.0");
    install(project, "@mui/material", "9.4.1");
    install(project, "react-hook-form", "7.50.0");

    writeJson(join(project, "package.json"), {});
    expect(checkPeers(project, submoduleInstall(root))).toEqual([]);

    writeJson(join(project, "package.json"), {
      dependencies: { "react-hook-form": "^7.50.0" },
    });
    expect(checkPeers(project, submoduleInstall(root))).toEqual([
      "@forest/form needs react-hook-form@^7.88.0, but 7.50.0 is installed.",
    ]);
  });

  it("reports nothing without the libraries' manifests", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root } = createProject(temp());
    expect(checkPeers(project, submoduleInstall(root))).toEqual([]);
  });
});
