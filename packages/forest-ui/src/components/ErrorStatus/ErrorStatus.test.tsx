import { createTheme } from "@mui/material/styles";
import { afterEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import ErrorStatus, {
  errorStatusDefaults,
  getErrorStatus,
} from "./ErrorStatus";
import errorStatusClasses, { errorStatusName } from "./errorStatusClasses";

/**
 * Sets how many entries the session history has.
 *
 * @param length - The history length.
 */
const setHistoryLength = (length: number) =>
  vi.spyOn(History.prototype, "length", "get").mockReturnValue(length);

describe("ErrorStatus", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([401, 403, 404, 500, 502, 503])(
    "shows the defaults of %i",
    (code) => {
      renderWithProviders(<ErrorStatus code={code} />);

      expect(screen.getByText(String(code))).toHaveClass(
        errorStatusClasses.code
      );
      expect(
        screen.getByRole("heading", {
          level: 1,
          name: errorStatusDefaults[code].title,
        })
      ).toBeInTheDocument();
      expect(
        screen.getByText(errorStatusDefaults[code].message)
      ).toBeInTheDocument();
      expect(
        document.querySelector(`.${errorStatusClasses.avatar} svg`)
      ).toBeInTheDocument();
    }
  );

  it("uses the defaults of 500 for other codes", () => {
    renderWithProviders(<ErrorStatus code={418} />);

    expect(screen.getByText("418")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: errorStatusDefaults[500].title })
    ).toBeInTheDocument();
  });

  it("shows custom props, and no code or message without them", () => {
    renderWithProviders(
      <ErrorStatus
        actions={<button type="button">Retry</button>}
        icon={<span data-testid="icon" />}
        title="Device offline"
      >
        <p>extra</p>
      </ErrorStatus>
    );

    expect(
      screen.getByRole("heading", { name: "Device offline" })
    ).toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
    expect(screen.getByText("extra")).toBeInTheDocument();
    expect(
      document.querySelector(`.${errorStatusClasses.code}`)
    ).not.toBeInTheDocument();
    expect(
      document.querySelector(`.${errorStatusClasses.message}`)
    ).not.toBeInTheDocument();
  });

  it("links Home to homeHref through the router", async () => {
    /** Router navigation spy. */
    const navigate = vi.fn();
    renderWithProviders(<ErrorStatus code={404} homeHref="/dashboard" />, {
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
    renderWithProviders(<ErrorStatus code={404} />);

    await userEvent.click(screen.getByRole("button", { name: "Go back" }));

    expect(back).toHaveBeenCalledOnce();
  });

  it("hides Back without history, and the buttons when asked", () => {
    setHistoryLength(1);
    /** The rendered page. */
    const { rerender } = renderWithProviders(<ErrorStatus code={404} />);
    expect(
      screen.queryByRole("button", { name: "Go back" })
    ).not.toBeInTheDocument();

    setHistoryLength(2);
    rerender(<ErrorStatus code={404} showBack={false} showHome={false} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(
      document.querySelector(`.${errorStatusClasses.actions}`)
    ).not.toBeInTheDocument();
  });

  it("is a card with the root class, className and sx", () => {
    /** The rendered card. */
    const { container } = renderWithProviders(
      <ErrorStatus className="custom" code={404} sx={{ m: "3px" }} />
    );

    expect(container.firstChild).toHaveClass(
      errorStatusClasses.root,
      errorStatusClasses.card,
      "custom"
    );
    expect(container.firstChild).toHaveStyle({ margin: "3px" });
    expect(
      document.querySelector(`.${errorStatusClasses.fullPage}`)
    ).not.toBeInTheDocument();
  });

  it("wraps the card to fill the viewport with fullPage", () => {
    /** The rendered page. */
    const { container } = renderWithProviders(
      <ErrorStatus className="custom" code={404} fullPage sx={{ m: "3px" }} />
    );

    /** The wrapper. */
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass(
      errorStatusClasses.root,
      errorStatusClasses.fullPage,
      "custom"
    );
    expect(root).toHaveStyle({ margin: "3px" });
    expect(root.firstChild).toHaveClass(errorStatusClasses.card);
    expect(root.firstChild).not.toHaveClass(errorStatusClasses.root);
  });

  it("applies theme root overrides to the outermost element", () => {
    /** Theme that styles the root. */
    const theme = createTheme({
      components: {
        [errorStatusName]: { styleOverrides: { root: { padding: "7px" } } },
      },
    });

    /** The card alone. */
    const card = renderWithProviders(<ErrorStatus code={404} />, { theme });
    expect(card.container.firstChild).toHaveStyle({ padding: "7px" });
    card.unmount();

    /** The full page. */
    const page = renderWithProviders(<ErrorStatus code={404} fullPage />, {
      theme,
    });
    /** The wrapper. */
    const root = page.container.firstChild as HTMLElement;
    expect(root).toHaveStyle({ padding: "7px" });
    expect(root.firstChild).not.toHaveStyle({ padding: "7px" });
  });

  it("reads default props from the theme", () => {
    /** Theme that gives every status page a home. */
    const theme = createTheme({
      components: {
        [errorStatusName]: { defaultProps: { homeHref: "/start" } },
      },
    });

    renderWithProviders(<ErrorStatus code={404} />, { theme });

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/start"
    );
  });
});

describe("ErrorStatus accessibility", () => {
  afterEach(() => vi.restoreAllMocks());

  it("has no violations with the defaults", async () => {
    setHistoryLength(2);
    renderWithProviders(<ErrorStatus code={404} />);

    await expectNoA11yViolations();
  });

  it("has no violations with custom content", async () => {
    renderWithProviders(
      <ErrorStatus
        actions={<button type="button">Retry</button>}
        message="Check the cable."
        title="Device offline"
      />
    );

    await expectNoA11yViolations();
  });

  it("has no violations without buttons", async () => {
    renderWithProviders(
      <ErrorStatus code={500} showBack={false} showHome={false} />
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

describe("ErrorStatus with an error", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("shows the status of a response", () => {
    renderWithProviders(
      <ErrorStatus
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
    renderWithProviders(<ErrorStatus error={error} showDetails />);

    expect(screen.getByText("500")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Details" }));
    expect(screen.getByText(/Error: boom/)).toBeVisible();
  });

  it("describes responses and other values in the details", () => {
    /** The rendered page. */
    const { rerender } = renderWithProviders(
      <ErrorStatus
        error={{ status: 403, statusText: "Forbidden" }}
        showDetails
      />
    );
    expect(screen.getByText("403 Forbidden")).toBeInTheDocument();

    rerender(<ErrorStatus error={{ status: 403 }} showDetails />);
    expect(screen.getAllByText("403")).toHaveLength(2);

    rerender(<ErrorStatus error="text" showDetails />);
    expect(screen.getByText("text")).toBeInTheDocument();

    /** An error without a stack. */
    const error = new Error("no stack");
    error.stack = undefined;
    rerender(<ErrorStatus error={error} showDetails />);
    expect(screen.getByText("no stack")).toBeInTheDocument();
  });

  it("shows details in development and hides them in production", () => {
    vi.stubEnv("NODE_ENV", "development");
    /** The page rendered in development. */
    const { unmount } = renderWithProviders(
      <ErrorStatus error={new Error("boom")} />
    );
    expect(
      document.querySelector(`.${errorStatusClasses.details}`)
    ).toBeInTheDocument();
    unmount();

    // A fresh render, as React's hooks differ between the two modes.
    vi.stubEnv("NODE_ENV", "production");
    renderWithProviders(<ErrorStatus error={new Error("boom")} />);
    expect(
      document.querySelector(`.${errorStatusClasses.details}`)
    ).not.toBeInTheDocument();
  });

  it("hides details when asked", () => {
    renderWithProviders(
      <ErrorStatus error={new Error("boom")} showDetails={false} />
    );

    expect(
      screen.queryByRole("button", { name: "Details" })
    ).not.toBeInTheDocument();
  });

  it("adds Try again for reset, after Home and before other actions", async () => {
    /** Reset spy. */
    const reset = vi.fn();
    renderWithProviders(
      <ErrorStatus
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
        [errorStatusName]: { defaultProps: { showDetails: false } },
      },
    });

    renderWithProviders(<ErrorStatus error={new Error("boom")} />, { theme });

    expect(
      screen.queryByRole("button", { name: "Details" })
    ).not.toBeInTheDocument();
  });
});

describe("ErrorStatus accessibility with an error", () => {
  it("has no violations with the details collapsed", async () => {
    renderWithProviders(
      <ErrorStatus error={new Error("boom")} reset={() => {}} showDetails />
    );

    await expectNoA11yViolations();
  });

  it("has no violations with the details expanded", async () => {
    renderWithProviders(<ErrorStatus error={new Error("boom")} showDetails />);
    await userEvent.click(screen.getByRole("button", { name: "Details" }));

    await expectNoA11yViolations();
  });
});
