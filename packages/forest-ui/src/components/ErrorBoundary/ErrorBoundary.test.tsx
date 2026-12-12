import { createTheme } from "@mui/material/styles";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import ErrorBoundary from "./ErrorBoundary";

/**
 * Throws while `fail` is true.
 *
 * @param props - Whether to throw.
 * @param props.fail - Whether to throw.
 * @returns A paragraph.
 */
function Child({ fail }: { fail: boolean }) {
  if (fail) throw new Error("boom");
  return <p>content</p>;
}

/**
 * A counter, to tell a remount from a rerender.
 *
 * @returns A button counting its clicks.
 */
function Counter() {
  /** Clicks so far. */
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)} type="button">
      Count {count}
    </button>
  );
}

describe("ErrorBoundary", () => {
  beforeEach(() => {
    // React logs every error an error boundary catches.
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => vi.restoreAllMocks());

  it("renders its children", () => {
    renderWithProviders(
      <ErrorBoundary>
        <Child fail={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("shows an ErrorPage and reports the error", () => {
    /** Error callback. */
    const onError = vi.fn();
    renderWithProviders(
      <ErrorBoundary onError={onError}>
        <Child fail />
      </ErrorBoundary>
    );

    expect(screen.getByText("500")).toBeInTheDocument();
    expect(onError).toHaveBeenCalledWith(
      new Error("boom"),
      expect.objectContaining({ componentStack: expect.any(String) })
    );
  });

  it("renders a node fallback", () => {
    renderWithProviders(
      <ErrorBoundary fallback={<p>Oops</p>}>
        <Child fail />
      </ErrorBoundary>
    );

    expect(screen.getByText("Oops")).toBeInTheDocument();
  });

  it("passes the error and reset to a function fallback", async () => {
    /** Whether the child throws. */
    let fail = true;
    /**
     * Throws while `fail` is set.
     *
     * @returns The child.
     */
    function Flaky() {
      return <Child fail={fail} />;
    }
    renderWithProviders(
      <ErrorBoundary
        fallback={({ error, reset }) => (
          <button onClick={reset} type="button">
            {(error as Error).message}
          </button>
        )}
      >
        <Flaky />
      </ErrorBoundary>
    );

    fail = false;
    await userEvent.click(screen.getByRole("button", { name: "boom" }));

    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("reads default props from the theme", () => {
    renderWithProviders(
      <ErrorBoundary>
        <Child fail />
      </ErrorBoundary>,
      {
        theme: createTheme({
          components: {
            ForestErrorBoundary: { defaultProps: { fallback: <p>Themed</p> } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("resets when a reset key changes", () => {
    /** The rendered boundary. */
    const { rerender } = renderWithProviders(
      <ErrorBoundary fallback={<p>Oops</p>} resetKeys={["/a"]}>
        <Child fail />
      </ErrorBoundary>
    );
    expect(screen.getByText("Oops")).toBeInTheDocument();

    rerender(
      <ErrorBoundary fallback={<p>Oops</p>} resetKeys={["/a"]}>
        <Child fail={false} />
      </ErrorBoundary>
    );
    expect(screen.getByText("Oops")).toBeInTheDocument();

    rerender(
      <ErrorBoundary fallback={<p>Oops</p>} resetKeys={["/b"]}>
        <Child fail={false} />
      </ErrorBoundary>
    );
    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("Try again remounts the children", async () => {
    /** Throws on demand. */
    const state = { fail: false };
    /**
     * A counter that throws once `state.fail` is set and it rerenders.
     *
     * @returns The counter.
     */
    function Guarded() {
      if (state.fail) throw new Error("boom");
      return <Counter />;
    }
    /** The rendered boundary. */
    const { rerender } = renderWithProviders(
      <ErrorBoundary>
        <Guarded />
      </ErrorBoundary>
    );
    await userEvent.click(screen.getByRole("button", { name: "Count 0" }));
    expect(screen.getByRole("button", { name: "Count 1" })).toBeInTheDocument();

    state.fail = true;
    rerender(
      <ErrorBoundary>
        <Guarded key="again" />
      </ErrorBoundary>
    );
    expect(screen.getByText("500")).toBeInTheDocument();

    state.fail = false;
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByRole("button", { name: "Count 0" })).toBeInTheDocument();
  });

  it("reset remounts the children when the fallback has the same type", async () => {
    /** Throws on demand. */
    const state = { fail: true };
    /**
     * A counter that throws while `state.fail` is set, unless it is the
     * fallback, which it shows with a Reset button.
     *
     * @param props - Its props.
     * @param props.reset - The boundary's reset, when it is the fallback.
     * @returns The counter.
     */
    function Guarded({ reset }: { reset?: () => void }) {
      if (!reset && state.fail) throw new Error("boom");
      return (
        <>
          <Counter />
          {reset && (
            <button onClick={reset} type="button">
              Reset
            </button>
          )}
        </>
      );
    }
    renderWithProviders(
      <ErrorBoundary fallback={({ reset }) => <Guarded reset={reset} />}>
        <Guarded />
      </ErrorBoundary>
    );
    await userEvent.click(screen.getByRole("button", { name: "Count 0" }));
    expect(screen.getByRole("button", { name: "Count 1" })).toBeInTheDocument();

    state.fail = false;
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.queryByRole("button", { name: "Reset" })).toBeNull();
    expect(screen.getByRole("button", { name: "Count 0" })).toBeInTheDocument();
  });
});

describe("ErrorBoundary accessibility", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => vi.restoreAllMocks());

  it("has no violations with the default fallback", async () => {
    renderWithProviders(
      <ErrorBoundary>
        <Child fail />
      </ErrorBoundary>
    );

    await expectNoA11yViolations();
  });
});
