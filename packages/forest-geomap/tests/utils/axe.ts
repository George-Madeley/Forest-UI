import { expect } from "vitest";
import { configureAxe } from "vitest-axe";

/**
 * axe, without the rules jsdom or an isolated render can't satisfy:
 * `color-contrast` needs layout, which jsdom lacks, and the page-level rules
 * expect a whole page around the component.
 */
const axe = configureAxe({
  rules: {
    "color-contrast": { enabled: false },
    "landmark-one-main": { enabled: false },
    "page-has-heading-one": { enabled: false },
    region: { enabled: false },
  },
});

/**
 * Fails the test if axe finds accessibility violations. Each is listed with
 * its rule, what it requires and the selectors of the elements that break it.
 *
 * @param element - What to check; the whole body by default, so portals such
 * as menus and dialogs are included.
 */
export async function expectNoA11yViolations(
  element: Element = document.body
): Promise<void> {
  /** The violations axe found. */
  const { violations } = await axe(element);
  expect(
    violations.map(
      ({ id, help, nodes }) =>
        `${id}: ${help} (${nodes.map(({ target }) => target.join(" ")).join(", ")})`
    ),
    "accessibility violations"
  ).toEqual([]);
}
