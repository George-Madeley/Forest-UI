/**
 * A release of a library, as the migration planner steps through it.
 */
export interface MigrationRelease {
  version: string;
  /**
   * Release date, `YYYY-MM-DD`; none for the next release.
   */
  date?: string;
  /**
   * Route of the release's migration guide; none when it has no guide yet, and
   * the planner falls back to its changelog entries.
   */
  href?: string;
  /**
   * Whether the release breaks the library's API.
   */
  breaking: boolean;
  /**
   * A guide written ahead of the release it is for, which isn't out yet.
   */
  upcoming: boolean;
}
