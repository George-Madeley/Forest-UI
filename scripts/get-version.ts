import { execSync } from "child_process";
import { writeFileSync } from "fs";

interface Version {
  major: number;
  minor: number;
  patch: number;
}

interface VersionInfo extends Version {
  version: string;
  commitHash: string;
}

/**
 * Runs semantic-release in dry run mode and extracts the version string (vX.Y.Z).
 * Suppresses child process output except for extracting the version.
 * @returns {string} The version string, e.g., "v1.2.3", or "" on failure.
 */
function getNextReleaseVersion(): string {
  let output: string;
  try {
    output = execSync("npx semantic-release --dryRun", {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "ignore"],
    });
  } catch {
    return "";
  }

  const versionMatch = output.match(/Published release v?(\d+\.\d+\.\d+)/);
  if (!versionMatch) {
    return "";
  }
  return `v${versionMatch[1]}`;
}

/**
 * Splits a version string of the form vX.Y.Z into its numeric components.
 * @param {string} version Version string (e.g., v1.2.3)
 * @returns {{ major: number, minor: number, patch: number }} Or all -1 if parsing failed.
 */
function splitVersion(version: string): Version {
  const match = version.match(/^v(\d+)\.(\d+)\.(\d+)$/);
  if (!match) {
    return { major: -1, minor: -1, patch: -1 };
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
  };
}

/**
 * Gets the current git commit hash (short form).
 * Suppresses child process output.
 * @returns {string} The short commit hash or "" on failure.
 */
function getShortCommitHash(): string {
  try {
    return execSync("git rev-parse --short HEAD", {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

/**
 * Writes the version info to a JSON file.
 * @param {object} versionInfo The object containing version, major, minor, patch, commitHash.
 * @param {string} filename The filename to write to.
 */
function writeVersionJson(versionInfo: VersionInfo, filename = "version.json") {
  try {
    writeFileSync(filename, JSON.stringify(versionInfo, null, 2), {
      encoding: "utf-8",
    });
    console.log(`Version info written to ${filename}`);
  } catch {
    console.error(`Failed to write version info to ${filename}`);
  }
}

// Example usage:
const version = getNextReleaseVersion();
const { major, minor, patch } = splitVersion(version);
const commitHash = getShortCommitHash();

console.log("Version:", version);
console.log(`Major: ${major}, Minor: ${minor}, Patch: ${patch}`);
console.log("Commit hash:", commitHash);

const versionInfo: VersionInfo = { version, major, minor, patch, commitHash };
writeVersionJson(versionInfo);

// Optionally export as object for other scripts
export { versionInfo };
