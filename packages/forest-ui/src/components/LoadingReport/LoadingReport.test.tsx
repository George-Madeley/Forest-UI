import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import { reportCardClasses } from "../ReportCard";
import LoadingReport from "./LoadingReport";
import loadingReportClasses, {
  loadingReportName,
} from "./loadingReportClasses";

describe("LoadingReport", () => {
  it("spins without a value", () => {
    renderWithProviders(<LoadingReport />);

    /** The progress ring. */
    const progress = screen.getByRole("progressbar", { name: "Loading" });
    expect(progress).not.toHaveAttribute("aria-valuenow");
    expect(progress).toHaveClass(loadingReportClasses.progress);
    expect(
      screen.getByRole("heading", { name: "Loading" })
    ).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("fills to the value and shows the percentage", () => {
    renderWithProviders(<LoadingReport value={42.4} />);

    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "42"
    );
    expect(screen.getByText("42%")).toHaveClass(loadingReportClasses.value);
  });

  it("keeps the value within 0 to 100", () => {
    /** The rendered page. */
    const { rerender } = renderWithProviders(<LoadingReport value={150} />);
    expect(screen.getByText("100%")).toBeInTheDocument();

    rerender(<LoadingReport value={-5} />);
    expect(screen.getByText("0%")).toBeInTheDocument();
  });

  it("shows a custom title and message", () => {
    renderWithProviders(
      <LoadingReport message="Fetching the map tiles" title="Preparing" />
    );

    expect(
      screen.getByRole("progressbar", { name: "Preparing" })
    ).toBeInTheDocument();
    expect(screen.getByText("Fetching the map tiles")).toBeInTheDocument();
  });

  it("passes severity to the card", () => {
    /** The rendered card. */
    const { container } = renderWithProviders(
      <LoadingReport severity="info" />
    );

    expect(container.firstChild).toHaveClass(reportCardClasses.colorInfo);
  });

  it("applies the root utility class and className", () => {
    /** The rendered page. */
    const { container } = renderWithProviders(
      <LoadingReport className="custom" />
    );

    expect(container.firstChild).toHaveClass(
      loadingReportClasses.root,
      "custom"
    );
  });

  it("fills the viewport with fullPage", () => {
    /** The rendered page. */
    const { container } = renderWithProviders(<LoadingReport fullPage />);

    expect(container.firstChild).toHaveClass(reportCardClasses.fullPage);
  });

  it("reads default props from the theme", () => {
    /** Theme with a default title. */
    const theme = createTheme({
      components: {
        [loadingReportName]: { defaultProps: { title: "Starting" } },
      },
    });

    renderWithProviders(<LoadingReport />, { theme });

    expect(
      screen.getByRole("heading", { name: "Starting" })
    ).toBeInTheDocument();
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    renderWithProviders(
      <LoadingReport className="mine" id="report" ref={ref} />
    );

    /** The root. */
    const root = document.getElementById("report");
    expect(root).toHaveClass(loadingReportClasses.root, "mine");
    expect(ref.current).toBe(root);
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <LoadingReport classes={{ root: "mine", progress: "other" }} />
    );

    expect(document.querySelector(`.${loadingReportClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(
      document.querySelector(`.${loadingReportClasses.progress}`)
    ).toHaveClass("other");
  });
});

describe("LoadingReport accessibility", () => {
  it("has no violations while spinning", async () => {
    renderWithProviders(<LoadingReport message="Please wait" />);

    await expectNoA11yViolations();
  });

  it("has no violations with a value", async () => {
    renderWithProviders(<LoadingReport value={60} />);

    await expectNoA11yViolations();
  });
});
