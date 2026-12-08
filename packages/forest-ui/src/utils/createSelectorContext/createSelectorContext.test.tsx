import { memo } from "react";
import { describe, expect, it, vi } from "vitest";

import { render, renderHook, screen } from "../../../tests/utils/render";
import { createSelectorContext } from "./createSelectorContext";

/** A device's status, as a large often-changing context value would be. */
interface Status {
  /** Battery level in percent. */
  battery: number;
  /** Signal strength in dBm. */
  signal: number;
}

/** The context under test. */
const { Provider: StatusProvider, useSelector: useStatus } =
  createSelectorContext<Status>("Status");

/** Called on every render of each consumer. */
const renders = { battery: vi.fn(), signal: vi.fn(), whole: vi.fn() };

/** Shows the battery level. */
const Battery = memo(function Battery() {
  renders.battery();
  return <p>Battery {useStatus((status) => status.battery)}</p>;
});

/** Shows the signal strength. */
const Signal = memo(function Signal() {
  renders.signal();
  return <p>Signal {useStatus((status) => status.signal)}</p>;
});

/** Shows the whole status. */
const Whole = memo(function Whole() {
  renders.whole();
  /** The whole status. */
  const status = useStatus();
  return (
    <p>
      Whole {status.battery}/{status.signal}
    </p>
  );
});

/**
 * Provides a status to memoised consumers.
 *
 * @param props - The status.
 * @param props.status - The status to provide.
 * @returns The provider and its consumers.
 */
function App({ status }: { status: Status }) {
  return (
    <StatusProvider value={status}>
      <Battery />
      <Signal />
      <Whole />
    </StatusProvider>
  );
}

/**
 * Counts each consumer's renders since the last reset.
 *
 * @returns The render counts.
 */
const counts = () => ({
  battery: renders.battery.mock.calls.length,
  signal: renders.signal.mock.calls.length,
  whole: renders.whole.mock.calls.length,
});

/** Clears the render counts. */
const resetCounts = () =>
  Object.values(renders).forEach((fn) => fn.mockClear());

describe("createSelectorContext", () => {
  it("gives consumers the whole value or the slice they select", () => {
    render(<App status={{ battery: 80, signal: -60 }} />);
    expect(screen.getByText("Battery 80")).toBeInTheDocument();
    expect(screen.getByText("Signal -60")).toBeInTheDocument();
    expect(screen.getByText("Whole 80/-60")).toBeInTheDocument();
  });

  it("re-renders only the consumers whose slice changed", () => {
    /** The rendered tree. */
    const { rerender } = render(<App status={{ battery: 80, signal: -60 }} />);
    resetCounts();

    rerender(<App status={{ battery: 70, signal: -60 }} />);

    expect(screen.getByText("Battery 70")).toBeInTheDocument();
    expect(screen.getByText("Whole 70/-60")).toBeInTheDocument();
    expect(counts()).toEqual({ battery: 1, signal: 0, whole: 1 });
  });

  it("doesn't re-render consumers when the provider gets the same value", () => {
    /** The provided status. */
    const status = { battery: 80, signal: -60 };
    /** The rendered tree. */
    const { rerender } = render(<App status={status} />);
    resetCounts();

    rerender(<App status={status} />);

    expect(counts()).toEqual({ battery: 0, signal: 0, whole: 0 });
  });

  it("renders a consumer rendering with the provider once, with the new value", () => {
    /** Called with the battery level on every render. */
    const seen = vi.fn();
    /**
     * Records the battery level on each render, without memo.
     *
     * @returns Nothing visible.
     */
    function Recorder() {
      seen(useStatus((status) => status.battery));
      return null;
    }
    /** The rendered tree. */
    const { rerender } = render(
      <StatusProvider value={{ battery: 1, signal: 0 }}>
        <Recorder />
      </StatusProvider>
    );
    rerender(
      <StatusProvider value={{ battery: 2, signal: 0 }}>
        <Recorder />
      </StatusProvider>
    );
    expect(seen.mock.calls).toEqual([[1], [2]]);
  });

  it("keeps an equal slice when given an equality check", () => {
    /** Called on every render of the consumer. */
    const pairRenders = vi.fn();
    /** Shows the battery from a selector that builds a new object each time. */
    const Pair = memo(function Pair() {
      pairRenders();
      /** A new object on every selection. */
      const pair = useStatus(
        (status) => ({ battery: status.battery }),
        (a, b) => a.battery === b.battery
      );
      return <p>Pair {pair.battery}</p>;
    });
    /** The rendered tree. */
    const { rerender } = render(
      <StatusProvider value={{ battery: 50, signal: -70 }}>
        <Pair />
      </StatusProvider>
    );
    pairRenders.mockClear();

    rerender(
      <StatusProvider value={{ battery: 50, signal: -50 }}>
        <Pair />
      </StatusProvider>
    );

    expect(pairRenders).not.toHaveBeenCalled();
  });

  it("throws outside the provider, naming the hook and provider", () => {
    expect(() => renderHook(() => useStatus())).toThrow(
      "`useStatus` can only be used in child components of `<StatusProvider>`"
    );
  });
});
