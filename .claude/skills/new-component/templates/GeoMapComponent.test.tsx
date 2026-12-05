import { createTheme } from "@mui/material/styles";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderMap, screen } from "../../../tests/utils/render";
import Placeholder from "./Placeholder";
import placeholderClasses, { placeholderName } from "./placeholderClasses";

describe("Placeholder", () => {
  it("renders its children inside the map", async () => {
    renderMap(<Placeholder>content</Placeholder>);

    expect(await screen.findByText("content")).toBeInTheDocument();
  });

  it("applies the root utility class and className", async () => {
    renderMap(<Placeholder className="custom">content</Placeholder>);

    /** The component's root element, which holds the text. */
    const root = await screen.findByText("content");
    expect(root).toHaveClass(placeholderClasses.root, "custom");
  });

  it("reads default props from the theme", async () => {
    /** Theme that gives the component a default class name. */
    const theme = createTheme({
      components: {
        [placeholderName]: { defaultProps: { className: "from-theme" } },
      },
    });

    renderMap(<Placeholder>content</Placeholder>, { theme });

    expect(await screen.findByText("content")).toHaveClass("from-theme");
  });

  it.todo("__behaviour__");
});

describe("Placeholder accessibility", () => {
  it("has no violations", async () => {
    renderMap(<Placeholder>content</Placeholder>);
    await screen.findByText("content");

    await expectNoA11yViolations();
  });
});
