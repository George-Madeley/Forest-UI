import { describe, expect, it } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useLoading from "./useLoading";

/**
 * Creates a promise with its resolve and reject functions.
 *
 * @returns The promise and its controls.
 */
const deferred = () => {
  /** Settles the promise successfully. */
  let resolve!: () => void;
  /** Settles the promise with an error. */
  let reject!: (error: Error) => void;
  /** The pending promise. */
  const promise = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

describe("useLoading", () => {
  it("is not loading before the handler runs", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useLoading(async () => {}));

    expect(result.current[0]).toBe(false);
  });

  it("is loading while the function runs, and not after it resolves", async () => {
    /** Controls for the pending function. */
    const pending = deferred();
    /** The rendered hook. */
    const { result } = renderHook(() => useLoading(() => pending.promise));
    /** The running handler. */
    let run: Promise<void> | undefined;

    act(() => {
      run = result.current[1]();
    });
    expect(result.current[0]).toBe(true);

    await act(async () => {
      pending.resolve();
      await run;
    });
    expect(result.current[0]).toBe(false);
  });

  it("stops loading and passes the error on when the function rejects", async () => {
    /** Controls for the pending function. */
    const pending = deferred();
    /** The rendered hook. */
    const { result } = renderHook(() => useLoading(() => pending.promise));
    /** The running handler, with its rejection observed straight away. */
    let run: Promise<unknown> | undefined;

    act(() => {
      run = result.current[1]().catch((error: unknown) => error);
    });
    await act(async () => {
      pending.reject(new Error("failed"));
    });

    expect(await run).toEqual(new Error("failed"));
    expect(result.current[0]).toBe(false);
  });
});
