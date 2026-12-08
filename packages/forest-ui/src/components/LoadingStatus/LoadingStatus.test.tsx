import { createTheme } from "@mui/material/styles";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import { errorStatusClasses } from "../ErrorStatus";
import LoadingStatus from "./LoadingStatus";
import loadingStatusClasses, {
  loadingStatusName,
} from "./loadingStatusClasses";

describe("LoadingStatus", () => {
  it("spins without a value", () => {
    renderWithProviders(<LoadingStatus />);

    /** The progress ring. */
    const progress = screen.getByRole("progressbar", { name: "Loading" });
    expect(progress).not.toHaveAttribute("aria-valuenow");
    expect(progress).toHaveClass(loadingStatusClasses.progress);
    expect(
      screen.getByRole("heading", { name: "Loading" })
    ).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("fills to the value and shows the percentage", () => {
    renderWithProviders(<LoadingStatus value={42.4} />);

    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "42"
    );
    expect(screen.getByText("42%")).toHaveClass(loadingStatusClasses.value);
  });

  it("keeps the value within 0 to 100", () => {
    /** The rendered page. */
    const { rerender } = renderWithProviders(<LoadingStatus value={150} />);
    expect(screen.getByText("100%")).toBeInTheDocument();

    rerender(<LoadingStatus value={-5} />);
    expect(screen.getByText("0%")).toBeInTheDocument();
  });

  it("shows a custom title and message", () => {
    renderWithProviders(
      <LoadingStatus message="Fetching the map tiles" title="Preparing" />
    );

    expect(
      screen.getByRole("progressbar", { name: "Preparing" })
    ).toBeInTheDocument();
    expect(screen.getByText("Fetching the map tiles")).toBeInTheDocument();
  });

  it("applies the root utility class and className", () => {
    /** The rendered page. */
    const { container } = renderWithProviders(
      <LoadingStatus className="custom" />
    );

    expect(container.firstChild).toHaveClass(
      loadingStatusClasses.root,
      "custom"
    );
  });

  it("fills the viewport with fullPage", () => {
    /** The rendered page. */
    const { container } = renderWithProviders(<LoadingStatus fullPage />);

    expect(container.firstChild).toHaveClass(errorStatusClasses.fullPage);
  });

  it("reads default props from the theme", () => {
    /** Theme with a default title. */
    const theme = createTheme({
      components: {
        [loadingStatusName]: { defaultProps: { title: "Starting" } },
      },
    });

    renderWithProviders(<LoadingStatus />, { theme });

    expect(
      screen.getByRole("heading", { name: "Starting" })
    ).toBeInTheDocument();
  });
});

describe("LoadingStatus accessibility", () => {
  it("has no violations while spinning", async () => {
    renderWithProviders(<LoadingStatus message="Please wait" />);

    await expectNoA11yViolations();
  });

  it("has no violations with a value", async () => {
    renderWithProviders(<LoadingStatus value={60} />);

    await expectNoA11yViolations();
  });
});
