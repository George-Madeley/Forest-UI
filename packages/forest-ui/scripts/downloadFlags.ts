/**
 * Download Twemoji flag SVGs for all ISO-3166-1 alpha-2 country codes in `countryIso2`.
 *
 * Usage examples:
 *   node downloadFlags.ts --out ./flags
 *   node downloadFlags.ts -o ./flags --verbose
 *   node downloadFlags.ts --help
 *
 * Notes:
 * - This script uses the Twemoji CDN SVG endpoints.
 * - Output files are written as: <outDir>/<countryIso>.svg
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

/**
 * A union-typed readonly list of ISO-3166-1 alpha-2 country codes (lowercase).
 * Each output file will be named `${countryIso}.svg`.
 */
const countryIso2 = [
  "af",
  "al",
  "dz",
  "ad",
  "ao",
  "ag",
  "ar",
  "am",
  "aw",
  "au",
  "at",
  "az",
  "bs",
  "bh",
  "bd",
  "bb",
  "by",
  "be",
  "bz",
  "bj",
  "bt",
  "bo",
  "ba",
  "bw",
  "br",
  "io",
  "bn",
  "bg",
  "bf",
  "bi",
  "kh",
  "cm",
  "ca",
  "cv",
  "bq",
  "cf",
  "td",
  "cl",
  "cn",
  "co",
  "km",
  "cd",
  "cg",
  "cr",
  "ci",
  "hr",
  "cu",
  "cw",
  "cy",
  "cz",
  "dk",
  "dj",
  "dm",
  "do",
  "ec",
  "eg",
  "sv",
  "gq",
  "er",
  "ee",
  "et",
  "fj",
  "fo",
  "fi",
  "fr",
  "gf",
  "pf",
  "ga",
  "gm",
  "ge",
  "de",
  "gh",
  "gr",
  "gd",
  "gp",
  "gu",
  "gt",
  "gn",
  "gw",
  "gy",
  "ht",
  "hn",
  "hk",
  "hu",
  "is",
  "in",
  "id",
  "ir",
  "iq",
  "ie",
  "il",
  "it",
  "jm",
  "jp",
  "jo",
  "kz",
  "ke",
  "ki",
  "xk",
  "kw",
  "kg",
  "la",
  "lv",
  "lb",
  "ls",
  "lr",
  "ly",
  "li",
  "lt",
  "lu",
  "mo",
  "mk",
  "mg",
  "mw",
  "my",
  "mv",
  "ml",
  "mt",
  "mh",
  "mq",
  "mr",
  "mu",
  "mx",
  "fm",
  "md",
  "mc",
  "mn",
  "me",
  "ma",
  "mz",
  "mm",
  "na",
  "nr",
  "np",
  "nl",
  "nc",
  "nz",
  "ni",
  "ne",
  "ng",
  "kp",
  "no",
  "om",
  "pk",
  "pw",
  "ps",
  "pa",
  "pg",
  "py",
  "pe",
  "ph",
  "pl",
  "pm",
  "pt",
  "pr",
  "qa",
  "re",
  "ro",
  "ru",
  "rw",
  "kn",
  "lc",
  "vc",
  "ws",
  "sm",
  "st",
  "sa",
  "sn",
  "rs",
  "sc",
  "sl",
  "sg",
  "sk",
  "si",
  "sb",
  "so",
  "za",
  "kr",
  "ss",
  "es",
  "lk",
  "sd",
  "sr",
  "sz",
  "se",
  "ch",
  "sy",
  "tw",
  "tj",
  "tz",
  "th",
  "tl",
  "tg",
  "to",
  "tt",
  "tn",
  "tr",
  "tm",
  "tv",
  "ug",
  "ua",
  "ae",
  "gb",
  "us",
  "uy",
  "uz",
  "vu",
  "va",
  "ve",
  "vn",
  "wf",
  "ye",
  "yt",
  "zm",
  "zw",
] as const;

/**
 * The alphabet used to map letters a-z to the "regional indicator symbol" codepoints
 * used by Unicode flag sequences.
 */
const alphabet = "abcdefghijklmnopqrstuvwxyz";

/**
 * The base codepoint (in hex) for the regional indicator symbol letter "A".
 * Unicode: U+1F1E6 (REGIONAL INDICATOR SYMBOL LETTER A).
 */
const aLetterCodepointHex = "1f1e6";

/**
 * A mapping of lowercase letters a-z -> hex codepoint string for that regional indicator symbol.
 * Example: { a: "1f1e6", b: "1f1e7", ... }
 */
const codepointsByLetter: Record<string, string> = alphabet
  .split("")
  .reduce<Record<string, string>>((obj, currentLetter, index) => {
    /** Decimal representation of U+1F1E6 to allow incrementing by index. */
    const baseDecimal = parseInt(aLetterCodepointHex, 16);

    return {
      ...obj,
      // Construct alphabet by incrementing A letter codepoint value.
      [currentLetter]: Number(baseDecimal + index).toString(16),
    };
  }, {});

/**
 * CLI options supported by this script.
 */
interface CliOptions {
  /** Output directory to write SVGs to. */
  outDir: string;
  /** Whether to emit verbose logs. */
  verbose: boolean;
  /** Whether the user asked for help output. */
  help: boolean;
}

/**
 * Default output directory name, relative to the current working directory.
 */
const DEFAULT_OUT_DIR = "flags";

/**
 * Twemoji version pinned by the original script (kept as a documented constant).
 */
const TWEMOJI_VERSION = "14.0.2";

/**
 * Base CDN URL for Twemoji SVG assets.
 */
const TWEMOJI_SVG_BASE_URL = `https://cdnjs.cloudflare.com/ajax/libs/twemoji/${TWEMOJI_VERSION}/svg`;

/**
 * Entry point: parses CLI args, ensures output directory exists,
 * then downloads each flag SVG and writes it to disk.
 */
async function main(): Promise<void> {
  /** Parsed CLI options for this run. */
  const options = parseCliArgs(process.argv.slice(2));

  if (options.help) {
    printHelp();
    return;
  }

  mkdirSync(options.outDir, { recursive: true });

  if (options.verbose) {
    console.log(`[verbose] Output directory: ${resolve(options.outDir)}`);
    console.log(`[verbose] Twemoji SVG base URL: ${TWEMOJI_SVG_BASE_URL}`);
    console.log(`[verbose] Countries: ${countryIso2.length}`);
  }

  /** Number of successful downloads. */
  let okCount = 0;

  /** Number of failed downloads. */
  let failCount = 0;

  for (const countryIso of countryIso2) {
    try {
      const srcUrl = buildSvgUrl(countryIso);
      const outFile = join(options.outDir, `${countryIso}.svg`);

      if (options.verbose) {
        console.log(
          `[verbose] Downloading ${countryIso}: ${srcUrl} -> ${outFile}`
        );
      }

      const svgText = await downloadSvg(srcUrl);
      writeFileSync(outFile, svgText, "utf8");
      okCount += 1;
    } catch (err) {
      failCount += 1;
      console.error(
        `[error] Failed to download ${countryIso}: ${(err as Error).message}`
      );
    }
  }

  console.log(
    `Done. Downloaded: ${okCount}. Failed: ${failCount}. Output: ${resolve(options.outDir)}`
  );
}

/**
 * Parses CLI arguments into structured options.
 *
 * Supported flags:
 * - --out <dir> / -o <dir>
 * - --verbose / -v
 * - --help / -h
 *
 * @param argv CLI args excluding "node" and script path (i.e. process.argv.slice(2)).
 * @returns Parsed CLI options.
 */
function parseCliArgs(argv: string[]): CliOptions {
  /** Whether verbose mode is enabled. */
  let verbose = false;

  /** Whether help output was requested. */
  let help = false;

  /** Output directory to write into. */
  let outDir = DEFAULT_OUT_DIR;

  for (let i = 0; i < argv.length; i++) {
    /** Current argument being processed. */
    const arg = argv[i];

    if (arg === "--help" || arg === "-h") {
      help = true;
      continue;
    }

    if (arg === "--verbose" || arg === "-v") {
      verbose = true;
      continue;
    }

    if (arg === "--out" || arg === "-o") {
      /** The next argument should be the directory path. */
      const next = argv[i + 1];
      if (!next || next.startsWith("-")) {
        throw new Error(`Missing value for ${arg}. Example: ${arg} ./flags`);
      }
      outDir = next;
      i += 1;
      continue;
    }

    // Unknown args: fail fast so typos don't go unnoticed.
    throw new Error(`Unknown argument: ${arg}. Run with --help to see usage.`);
  }

  return { outDir, verbose, help };
}

/**
 * Prints the help / usage text for the CLI.
 */
function printHelp(): void {
  console.log(
    `
Download Twemoji flag SVGs for ISO-3166-1 alpha-2 codes.

Usage:
  node download-flags.ts [--out <dir>] [--verbose]
  node download-flags.ts --help

Options:
  -o, --out <dir>     Output directory (default: ${DEFAULT_OUT_DIR})
  -v, --verbose       Verbose logging
  -h, --help          Show this help text
`.trim()
  );
}

/**
 * Builds the Twemoji SVG URL for a given ISO-3166-1 alpha-2 country code.
 *
 * Twemoji uses "regional indicator symbol" codepoints separated by a hyphen.
 * Example:
 *  - "us" -> "1f1fa-1f1f8" -> https://.../1f1fa-1f1f8.svg
 *
 * @param countryIso Lowercase 2-letter ISO code.
 * @returns Fully-qualified URL to the SVG on the Twemoji CDN.
 */
function buildSvgUrl(countryIso: string): string {
  /** First letter of the ISO code. */
  const a = countryIso[0];

  /** Second letter of the ISO code. */
  const b = countryIso[1];

  if (!a || !b) {
    throw new Error(
      `Invalid country ISO code (expected 2 letters): "${countryIso}"`
    );
  }

  /** Hex codepoint for first regional indicator letter. */
  const cpA = codepointsByLetter[a];

  /** Hex codepoint for second regional indicator letter. */
  const cpB = codepointsByLetter[b];

  if (!cpA || !cpB) {
    throw new Error(
      `Invalid country ISO code (expected a-z letters): "${countryIso}"`
    );
  }

  /** Combined hyphen-separated codepoint sequence used by Twemoji filenames. */
  const flagCodepoint = `${cpA}-${cpB}`;

  return `${TWEMOJI_SVG_BASE_URL}/${flagCodepoint}.svg`;
}

/**
 * Downloads a URL and returns the response body as text.
 *
 * @param url URL to fetch.
 * @returns Response body as a UTF-8 string.
 */
async function downloadSvg(url: string): Promise<string> {
  /** HTTP response object returned by fetch. */
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText} for ${url}`);
  }

  return await res.text();
}

// Run the script (and crash with a non-zero exit code on errors).
main().catch((err) => {
  console.error(`[fatal] ${(err as Error).message}`);
  process.exitCode = 1;
});
