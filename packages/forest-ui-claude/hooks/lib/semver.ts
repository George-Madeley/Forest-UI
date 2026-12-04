/**
 * @packageDocumentation
 *
 * The subset of npm's semver ranges that `peerDependencies` use, without the `semver` package.
 */
/**
 * Parses a version, or the version part of a range comparator, padding
 * missing or wildcard parts with `undefined`.
 *
 * @param text - E.g. `19.1.0`, `19.1`, `5.x`.
 * @returns Major, minor and patch.
 */
function parseVersion(text: string): (number | undefined)[] {
  const parts = text.replace(/^v/, "").split(/[-+]/)[0].split(".");
  return [0, 1, 2].map((index) => {
    const part = parts[index];
    return part === undefined || /^[x*]$/i.test(part)
      ? undefined
      : Number(part);
  });
}

/**
 * @param a - Version.
 * @param b - Version.
 * @returns Negative, zero or positive as `a` is lower, equal or higher.
 */
function compare(a: number[], b: number[]): number {
  for (let index = 0; index < 3; index++)
    if (a[index] !== b[index]) return a[index] - b[index];
  return 0;
}

/**
 * @param version - Installed version.
 * @param comparator - E.g. `^19.1`, `>=5`, `~1.2.3`, `9.4.0`, `*`.
 * @returns Whether the version satisfies the comparator.
 */
function satisfiesComparator(version: number[], comparator: string): boolean {
  const [, operator = "", rest] =
    /^(\^|~|>=|<=|>|<|=)?\s*(.*)$/.exec(comparator) ?? [];
  if (!rest || /^[x*]$/i.test(rest)) return true;
  const parsed = parseVersion(rest);
  const lower = parsed.map((part) => part ?? 0);
  const specified = parsed.findIndex((part) => part === undefined);
  const precision = specified < 0 ? 3 : specified;

  switch (operator) {
    case ">=":
      return compare(version, lower) >= 0;
    case ">":
      return compare(version, lower) > 0;
    case "<=":
      return compare(version, lower) <= 0;
    case "<":
      return compare(version, lower) < 0;
    case "^": {
      // The first non-zero part (or the last one given) must match.
      const fixed = Math.min(
        Math.max(
          lower.findIndex((part) => part !== 0),
          0
        ),
        precision - 1
      );
      return (
        compare(version, lower) >= 0 &&
        version
          .slice(0, fixed + 1)
          .every((part, index) => part === lower[index])
      );
    }
    case "~":
      return (
        compare(version, lower) >= 0 &&
        version
          .slice(0, Math.max(Math.min(precision, 2), 1))
          .every((part, index) => part === lower[index])
      );
    default:
      return version
        .slice(0, precision)
        .every((part, index) => part === lower[index]);
  }
}

/**
 * Checks a version against an npm range. Supports `||`, space-separated
 * comparators, hyphen-less `^`, `~`, `>=`, `>`, `<=`, `<`, exact, partial and
 * wildcard versions: what `peerDependencies` use.
 *
 * @param version - Installed version, e.g. `19.2.1`.
 * @param range - E.g. `^18.3 || ^19.1`.
 * @returns Whether `version` satisfies `range`.
 */
export function satisfies(version: string, range: string): boolean {
  const parsed = parseVersion(version).map((part) => part ?? 0);
  return range.split("||").some((alternative) =>
    alternative
      .trim()
      .replace(/(\^|~|>=|<=|>|<|=)\s+/g, "$1")
      .split(/\s+/)
      .every((comparator) => satisfiesComparator(parsed, comparator))
  );
}
