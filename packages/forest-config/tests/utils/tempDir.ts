import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach } from "vitest";

/**
 * Gives each test of the calling file its own temporary folder.
 *
 * @returns A getter for the current test's folder.
 */
export function tempDirPerTest(): () => string {
  /** The current test's folder. */
  let temp = "";
  beforeEach(() => {
    temp = mkdtempSync(join(tmpdir(), "forest-config-"));
  });
  afterEach(() => {
    rmSync(temp, { recursive: true, force: true });
  });
  return () => temp;
}
