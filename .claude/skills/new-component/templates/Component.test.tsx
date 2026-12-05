import { createTheme } from "@mui/material/styles";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import Placeholder from "./Placeholder";
import placeholderClasses, { placeholderName } from "./placeholderClasses";

describe("Placeholder", () => {
  it("renders its children", () => {
    renderWithProviders(<Placeholder>content</Placeholder>);

    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("applies the root utility class and className", () => {
    renderWithProviders(<Placeholder className="custom">content</Placeholder>);

    /** The component's root element, which holds the text. */
    const root = screen.getByText("content");
    expect(root).toHaveClass(placeholderClasses.root, "custom");
  });

  it("reads default props from the theme", () => {
    /** Theme that gives the component a default class name. */
    const theme = createTheme({
      components: {
        [placeholderName]: { defaultProps: { className: "from-theme" } },
      },
    });

    renderWithProviders(<Placeholder>content</Placeholder>, { theme });

    expect(screen.getByText("content")).toHaveClass("from-theme");
  });

  it.todo("__behaviour__");
});

describe("Placeholder accessibility", () => {
  it("has no violations", async () => {
    renderWithProviders(<Placeholder>content</Placeholder>);

    await expectNoA11yViolations();
  });
});
