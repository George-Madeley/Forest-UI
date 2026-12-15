import { ChangeType } from "~/utils/changelog";

/**
 * A changelog entry that touched a docs page's subject.
 */
export interface RecentChange {
  version: string;
  type: ChangeType;
  /** Title of the entry's changelog section, e.g. `Features`. */
  typeLabel: string;
  /** The entry's markdown, without its scope or commit link. */
  subject: string;
}
