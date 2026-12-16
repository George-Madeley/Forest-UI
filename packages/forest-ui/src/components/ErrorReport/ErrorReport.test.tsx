import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import reportCardClasses from "../ReportCard/reportCardClasses";
import ErrorReport, {
  errorReportDefaults,
  getErrorStatus,
} from "./ErrorReport";
import errorReportClasses, { errorReportName } from "./errorReportClasses";

/**
 * Sets how many entries the session history has.
 *
 * @param length - The history length.
 */
const setHistoryLength = (length: number) =>
  vi.spyOn(History.prototype, "length", "get").mockReturnValue(length);

describe("ErrorReport", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([401, 403, 404, 500, 502, 503])(
    "shows the defaults of %i",
    (code) => {
      renderWithProviders(<ErrorReport code={code} />);

      expect(screen.getByText(String(code))).toHaveClass(
        reportCardClasses.headline
      );
      expect(
        screen.getByRole("heading", {
          level: 2,
          name: errorReportDefaults[code].title,
        })
      ).toBeInTheDocument();
      expect(
        screen.getByText(errorReportDefaults[code].message)
      ).toBeInTheDocument();
      expect(
        document.querySelector(`.${reportCardClasses.avatar} svg`)
      ).toBeInTheDocument();
    }
  );

  it("puts the details' heading a level below the title", () => {
    /** The rendered card. */
    const { rerender } = renderWithProviders(
      <ErrorReport error={new Error("boom")} showDetails />
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Details" })
    ).toBeInTheDocument();

    rerender(<ErrorReport error={new Error("boom")} fullPage showDetails />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Details" })
    ).toBeInTheDocument();
  });

  it("uses the defaults of 500 for other codes", () => {
    renderWithProviders(<ErrorReport code={418} />);

    expect(screen.getByText("418")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: errorReportDefaults[500].title })
    ).toBeInTheDocument();
  });

  it("shows custom props, and no code or message without them", () => {
    renderWithProviders(
      <ErrorReport
        actions={<button type="button">Retry</button>}
        icon={<span data-testid="icon" />}
        title="Device offline"
      >
        <p>extra</p>
      </ErrorReport>
    );

    expect(
      screen.getByRole("heading", { name: "Device offline" })
    ).toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
    expect(screen.getByText("extra")).toBeInTheDocument();
    expect(
      document.querySelector(`.${reportCardClasses.headline}`)
    ).not.toBeInTheDocument();
    expect(
      document.querySelector(`.${reportCardClasses.message}`)
    ).not.toBeInTheDocument();
  });

  it("links Home to homeHref through the router", async () => {
    /** Router navigation spy. */
    const navigate = vi.fn();
    renderWithProviders(<ErrorReport code={404} homeHref="/dashboard" />, {
      router: { navigate },
    });

    /** The Home link. */
    const home = screen.getByRole("link", { name: "Home" });
    expect(home).toHaveAttribute("href", "/dashboard");
    await userEvent.click(home);
    expect(navigate).toHaveBeenCalledWith("/dashboard", expect.anything());
  });

  it("goes back through the history", async () => {
    setHistoryLength(2);
    /** Spy on history.back. */
    const back = vi.spyOn(History.prototype, "back").mockReturnValue();
    renderWithProviders(<ErrorReport code={404} />);

    await userEvent.click(screen.getByRole("button", { name: "Go back" }));

    expect(back).toHaveBeenCalledOnce();
  });

  it("hides Back without history, and the buttons when asked", () => {
    setHistoryLength(1);
    /** The rendered page. */
    const { rerender } = renderWithProviders(<ErrorReport code={404} />);
    expect(
      screen.queryByRole("button", { name: "Go back" })
    ).not.toBeInTheDocument();

    setHistoryLength(2);
    rerender(<ErrorReport code={404} showBack={false} showHome={false} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(
      document.querySelector(`.${reportCardClasses.actions}`)
    ).not.toBeInTheDocument();
  });

  it("is a card with the root class, className and sx", () => {
    /** The rendered card. */
    const { container } = renderWithProviders(
      <ErrorReport className="custom" code={404} sx={{ m: "3px" }} />
    );

    expect(container.firstChild).toHaveClass(
      errorReportClasses.root,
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
      <ErrorReport className="custom" code={404} fullPage sx={{ m: "3px" }} />
    );

    /** The wrapper. */
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass(
      errorReportClasses.root,
      reportCardClasses.fullPage,
      "custom"
    );
    expect(root).toHaveStyle({ margin: "3px" });
    expect(root.firstChild).toHaveClass(reportCardClasses.card);
    expect(root.firstChild).not.toHaveClass(errorReportClasses.root);
  });

  it("applies theme root overrides to the outermost element", () => {
    /** Theme that styles the root. */
    const theme = createTheme({
      components: {
        [errorReportName]: { styleOverrides: { root: { padding: "7px" } } },
      },
    });

    /** The card alone. */
    const card = renderWithProviders(<ErrorReport code={404} />, { theme });
    expect(card.container.firstChild).toHaveStyle({ padding: "7px" });
    card.unmount();

    /** The full page. */
    const page = renderWithProviders(<ErrorReport code={404} fullPage />, {
      theme,
    });
    /** The wrapper. */
    const root = page.container.firstChild as HTMLElement;
    expect(root).toHaveStyle({ padding: "7px" });
    expect(root.firstChild).not.toHaveStyle({ padding: "7px" });
  });

  it("styles the card's parts through its own root overrides", () => {
    /** Theme that styles the title of error reports only. */
    const theme = createTheme({
      components: {
        [errorReportName]: {
          styleOverrides: {
            root: {
              [`& .${reportCardClasses.title}`]: { color: "rgb(1, 2, 3)" },
            },
          },
        },
      },
    });

    renderWithProviders(<ErrorReport code={404} />, { theme });

    expect(screen.getByRole("heading", { level: 2 })).toHaveStyle({
      color: "rgb(1, 2, 3)",
    });
  });

  it("passes severity to the card", () => {
    /** The rendered card. */
    const { container } = renderWithProviders(
      <ErrorReport code={404} severity="error" />
    );

    expect(container.firstChild).toHaveClass(reportCardClasses.colorError);
  });

  it("reads default props from the theme", () => {
    /** Theme that gives every status page a home. */
    const theme = createTheme({
      components: {
        [errorReportName]: { defaultProps: { homeHref: "/start" } },
      },
    });

    renderWithProviders(<ErrorReport code={404} />, { theme });

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/start"
    );
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    renderWithProviders(
      <ErrorReport className="mine" code={404} id="report" ref={ref} />
    );

    /** The root. */
    const root = document.getElementById("report");
    expect(root).toHaveClass(errorReportClasses.root, "mine");
    expect(ref.current).toBe(root);
  });

  it("adds classes to its slots", () => {
    renderWithProviders(<ErrorReport classes={{ root: "mine" }} code={404} />);

    expect(document.querySelector(`.${errorReportClasses.root}`)).toHaveClass(
      "mine"
    );
  });
});

describe("ErrorReport accessibility", () => {
  afterEach(() => vi.restoreAllMocks());

  it("has no violations with the defaults", async () => {
    setHistoryLength(2);
    renderWithProviders(<ErrorReport code={404} />);

    await expectNoA11yViolations();
  });

  it("has no violations with custom content", async () => {
    renderWithProviders(
      <ErrorReport
        actions={<button type="button">Retry</button>}
        message="Check the cable."
        title="Device offline"
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations without buttons", async () => {
    renderWithProviders(
      <ErrorReport code={500} showBack={false} showHome={false} />
    );

    await expectNoA11yViolations();
  });
});

describe("getErrorStatus", () => {
  it.each([
    [new Response(null, { status: 404 }), 404],
    [{ status: 403, statusText: "Forbidden" }, 403],
    [{ status: 42 }, 500],
    [{ status: "404" }, 500],
    [new Error("boom"), 500],
    [null, 500],
    ["boom", 500],
  ])("gives %o the status %i", (error, status) => {
    expect(getErrorStatus(error)).toBe(status);
  });
});

describe("ErrorReport with an error", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("shows the status of a response", () => {
    renderWithProviders(
      <ErrorReport
        error={new Response(null, { status: 404 })}
        showDetails={false}
      />
    );

    expect(screen.getByText("404")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Page not found" })
    ).toBeInTheDocument();
  });

  it("shows 500 for a thrown error, with its stack in the details", async () => {
    /** The error thrown. */
    const error = new Error("boom");
    renderWithProviders(<ErrorReport error={error} showDetails />);

    expect(screen.getByText("500")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Details" }));
    expect(screen.getByText(/Error: boom/)).toBeVisible();
  });

  it("describes responses and other values in the details", () => {
    /** The rendered page. */
    const { rerender } = renderWithProviders(
      <ErrorReport
        error={{ status: 403, statusText: "Forbidden" }}
        showDetails
      />
    );
    expect(screen.getByText("403 Forbidden")).toBeInTheDocument();

    rerender(<ErrorReport error={{ status: 403 }} showDetails />);
    expect(screen.getAllByText("403")).toHaveLength(2);

    rerender(<ErrorReport error="text" showDetails />);
    expect(screen.getByText("text")).toBeInTheDocument();

    /** An error without a stack. */
    const error = new Error("no stack");
    error.stack = undefined;
    rerender(<ErrorReport error={error} showDetails />);
    expect(screen.getByText("no stack")).toBeInTheDocument();
  });

  it("shows details in development and hides them in production", () => {
    vi.stubEnv("NODE_ENV", "development");
    /** The page rendered in development. */
    const { unmount } = renderWithProviders(
      <ErrorReport error={new Error("boom")} />
    );
    expect(
      document.querySelector(`.${errorReportClasses.details}`)
    ).toBeInTheDocument();
    unmount();

    // A fresh render, as React's hooks differ between the two modes.
    vi.stubEnv("NODE_ENV", "production");
    renderWithProviders(<ErrorReport error={new Error("boom")} />);
    expect(
      document.querySelector(`.${errorReportClasses.details}`)
    ).not.toBeInTheDocument();
  });

  it("hides details when asked", () => {
    renderWithProviders(
      <ErrorReport error={new Error("boom")} showDetails={false} />
    );

    expect(
      screen.queryByRole("button", { name: "Details" })
    ).not.toBeInTheDocument();
  });

  it("adds Try again for reset, after Home and before other actions", async () => {
    /** Reset spy. */
    const reset = vi.fn();
    renderWithProviders(
      <ErrorReport
        actions={<button type="button">Report</button>}
        error={new Error("boom")}
        reset={reset}
        showBack={false}
        showDetails={false}
        showHome={false}
      />
    );

    /** The buttons, in order. */
    const buttons = screen.getAllByRole("button");
    expect(buttons.map((button) => button.textContent)).toEqual([
      "Try again",
      "Report",
    ]);
    await userEvent.click(buttons[0]);
    expect(reset).toHaveBeenCalledOnce();
  });

  it("reads default props from the theme", () => {
    /** Theme that hides details. */
    const theme = createTheme({
      components: {
        [errorReportName]: { defaultProps: { showDetails: false } },
      },
    });

    renderWithProviders(<ErrorReport error={new Error("boom")} />, { theme });

    expect(
      screen.queryByRole("button", { name: "Details" })
    ).not.toBeInTheDocument();
  });
});

describe("ErrorReport accessibility with an error", () => {
  it("has no violations with the details collapsed", async () => {
    renderWithProviders(
      <ErrorReport error={new Error("boom")} reset={() => {}} showDetails />
    );

    await expectNoA11yViolations();
  });

  it("has no violations with the details expanded", async () => {
    renderWithProviders(<ErrorReport error={new Error("boom")} showDetails />);
    await userEvent.click(screen.getByRole("button", { name: "Details" }));

    await expectNoA11yViolations();
  });
});
