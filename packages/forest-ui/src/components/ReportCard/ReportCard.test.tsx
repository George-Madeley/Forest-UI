import { createTheme } from "@mui/material/styles";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import ReportCard from "./ReportCard";
import reportCardClasses, { reportCardName } from "./reportCardClasses";

describe("ReportCard", () => {
  it("shows the icon, headline, title, message, actions and children", () => {
    renderWithProviders(
      <ReportCard
        actions={<button type="button">Retry</button>}
        headline="42"
        icon={<svg data-testid="icon" />}
        message="Check the cable."
        title="Device offline"
      >
        <p>More</p>
      </ReportCard>
    );

    expect(
      document.querySelector(`.${reportCardClasses.avatar}`)
    ).toContainElement(screen.getByTestId("icon"));
    expect(screen.getByText("42")).toHaveClass(reportCardClasses.headline);
    expect(
      screen.getByRole("heading", { level: 1, name: "Device offline" })
    ).toHaveClass(reportCardClasses.title);
    expect(screen.getByText("Check the cable.")).toHaveClass(
      reportCardClasses.message
    );
    expect(
      screen.getByRole("button", { name: "Retry" }).parentElement
    ).toHaveClass(reportCardClasses.actions);
    expect(screen.getByText("More")).toBeInTheDocument();
  });

  it("leaves out the headline, message and actions without them", () => {
    renderWithProviders(<ReportCard title="Done" />);

    for (const slot of ["headline", "message", "actions"] as const) {
      expect(
        document.querySelector(`.${reportCardClasses[slot]}`)
      ).not.toBeInTheDocument();
    }
  });

  it("is a card with the root class, className and sx", () => {
    /** The rendered card. */
    const { container } = renderWithProviders(
      <ReportCard className="custom" sx={{ m: "3px" }} title="Done" />
    );

    expect(container.firstChild).toHaveClass(
      reportCardClasses.root,
      reportCardClasses.card,
      "custom"
    );
    expect(container.firstChild).toHaveStyle({ margin: "3px" });
    expect(
      document.querySelector(`.${reportCardClasses.fullPage}`)
    ).not.toBeInTheDocument();
  });

  it("wraps the card to fill the viewport with fullPage", () => {
    /** The rendered page. */
    const { container } = renderWithProviders(
      <ReportCard className="custom" fullPage sx={{ m: "3px" }} title="Done" />
    );

    /** The wrapper. */
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass(
      reportCardClasses.root,
      reportCardClasses.fullPage,
      "custom"
    );
    expect(root).toHaveStyle({ margin: "3px" });
    expect(root.firstChild).toHaveClass(reportCardClasses.card);
    expect(root.firstChild).not.toHaveClass(reportCardClasses.root);
  });

  it("applies theme root overrides to the outermost element", () => {
    /** Theme that styles the root. */
    const theme = createTheme({
      components: {
        [reportCardName]: { styleOverrides: { root: { padding: "7px" } } },
      },
    });

    /** The card alone. */
    const card = renderWithProviders(<ReportCard title="Done" />, { theme });
    expect(card.container.firstChild).toHaveStyle({ padding: "7px" });
    card.unmount();

    /** The full page. */
    const page = renderWithProviders(<ReportCard fullPage title="Done" />, {
      theme,
    });
    /** The wrapper. */
    const root = page.container.firstChild as HTMLElement;
    expect(root).toHaveStyle({ padding: "7px" });
    expect(root.firstChild).not.toHaveStyle({ padding: "7px" });
  });

  it("reads default props from the theme", () => {
    /** Theme that gives every card a message. */
    const theme = createTheme({
      components: {
        [reportCardName]: { defaultProps: { message: "From the theme" } },
      },
    });

    renderWithProviders(<ReportCard title="Done" />, { theme });

    expect(screen.getByText("From the theme")).toBeInTheDocument();
  });
});

describe("ReportCard accessibility", () => {
  it("has no violations with only a title", async () => {
    renderWithProviders(<ReportCard title="Done" />);

    await expectNoA11yViolations();
  });

  it("has no violations with every part", async () => {
    renderWithProviders(
      <ReportCard
        actions={<button type="button">Retry</button>}
        headline="42"
        icon={<svg aria-hidden />}
        message="Check the cable."
        title="Device offline"
      >
        <p>More</p>
      </ReportCard>
    );

    await expectNoA11yViolations();
  });

  it("has no violations full page", async () => {
    renderWithProviders(<ReportCard fullPage title="Done" />);

    await expectNoA11yViolations();
  });
});
