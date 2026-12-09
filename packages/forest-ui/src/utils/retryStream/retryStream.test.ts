import { afterEach, describe, expect, it, vi } from "vitest";

import retryStream, { RetryStreamStatus } from "./retryStream";

/**
 * Yields items, then ends.
 *
 * @param items - The items.
 * @yields Each item.
 */
async function* ended(...items: number[]) {
  for (const item of items) yield item;
}

/**
 * Yields items, then fails.
 *
 * @param error - The error thrown after the items.
 * @param items - The items.
 * @yields Each item.
 */
async function* failing(error: unknown, ...items: number[]) {
  for (const item of items) yield item;
  throw error;
}

/**
 * Yields items, then stays open until the signal aborts.
 *
 * @param signal - Ends the stream with an error, as an aborted call does.
 * @param items - The items.
 * @yields Each item.
 */
async function* waiting(signal: AbortSignal, ...items: number[]) {
  for (const item of items) yield item;
  await new Promise((_, reject) =>
    signal.addEventListener("abort", () => reject(new Error("aborted")))
  );
}

/**
 * Runs `retryStream`, recording its items and statuses.
 *
 * @param open - Opens the stream.
 * @param options - The retry options.
 * @returns The records, the controller and the run's promise.
 */
function run(
  open: (signal: AbortSignal, attempt: number) => AsyncIterable<number>,
  options: Partial<Parameters<typeof retryStream<number>>[0]> = {}
) {
  /** Stops the stream. */
  const controller = new AbortController();
  /** Items received. */
  const items: number[] = [];
  /** Statuses with their error and attempt. */
  const statuses: [RetryStreamStatus, unknown, number][] = [];
  /** Times the stream was opened. */
  let opened = 0;
  /** Resolves once the stream stops. */
  const done = retryStream<number>({
    retryDelay: 0,
    ...options,
    /**
     * Opens the stream, counting the attempts.
     *
     * @param signal - The run's signal.
     * @returns The stream.
     */
    open: (signal) => open(signal, opened++),
    signal: controller.signal,
    /**
     * Records the item.
     *
     * @param item - The item.
     * @returns The new count.
     */
    onItem: (item) => items.push(item),
    /**
     * Records the status.
     *
     * @param status - The status, error and attempt.
     * @returns The new count.
     */
    onStatus: (...status) => statuses.push(status),
  });
  return { controller, items, statuses, done };
}

describe("retryStream", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("passes on every item and closes when the stream ends", async () => {
    /** The run. */
    const { items, statuses, done } = run(() => ended(1, 2));

    await done;

    expect(items).toEqual([1, 2]);
    expect(statuses.map(([status]) => status)).toEqual([
      "connecting",
      "open",
      "open",
      "closed",
    ]);
  });

  it("retries every error by default, then resets the count on an item", async () => {
    /** The error each failed attempt throws. */
    const error = new Error("down");
    /** The run. */
    const { items, statuses, done } = run((_, attempt) =>
      attempt < 2
        ? failing(error)
        : attempt === 2
          ? failing(error, 7)
          : ended(8)
    );

    await done;

    expect(items).toEqual([7, 8]);
    expect(statuses).toEqual([
      ["connecting", undefined, 0],
      ["retrying", error, 1],
      ["connecting", undefined, 1],
      ["retrying", error, 2],
      ["connecting", undefined, 2],
      ["open", undefined, 0],
      ["retrying", error, 1],
      ["connecting", undefined, 1],
      ["open", undefined, 0],
      ["closed", undefined, 0],
    ]);
  });

  it("stops with an error that shouldRetry rejects", async () => {
    /** The error thrown. */
    const error = new Error("denied");
    /** Rejects every error. */
    const shouldRetry = vi.fn(() => false);
    /** The run. */
    const { statuses, done } = run(() => failing(error), { shouldRetry });

    await done;

    expect(shouldRetry).toHaveBeenCalledWith(error);
    expect(statuses.at(-1)).toEqual(["error", error, 0]);
  });

  it("stops after maxRetries in a row", async () => {
    /** The error thrown. */
    const error = new Error("down");
    /** The run. */
    const { statuses, done } = run(() => failing(error), { maxRetries: 2 });

    await done;

    expect(statuses.filter(([status]) => status === "retrying")).toHaveLength(
      2
    );
    expect(statuses.at(-1)).toEqual(["error", error, 2]);
  });

  it("waits retryDelay, given as a number or a function", async () => {
    vi.useFakeTimers();
    /** The error thrown. */
    const error = new Error("down");
    /** Gives the delay of each retry. */
    const retryDelay = vi.fn((attempt: number) => attempt * 100);
    /** The run. */
    const { statuses } = run(
      (_, attempt) => (attempt < 2 ? failing(error) : ended()),
      { retryDelay }
    );

    await vi.advanceTimersByTimeAsync(99);
    expect(statuses.at(-1)?.[0]).toBe("retrying");
    await vi.advanceTimersByTimeAsync(1);
    await vi.advanceTimersByTimeAsync(199);
    expect(statuses.at(-1)?.[0]).toBe("retrying");
    await vi.advanceTimersByTimeAsync(1);
    expect(statuses.at(-1)?.[0]).toBe("closed");
    expect(retryDelay.mock.calls).toEqual([
      [1, error],
      [2, error],
    ]);
  });

  it("uses a delay of 1000 by default", async () => {
    vi.useFakeTimers();
    /** The stream's controller and statuses. */
    const { statuses } = run(
      (_, attempt) => (attempt === 0 ? failing(new Error("down")) : ended()),
      { retryDelay: undefined }
    );

    await vi.advanceTimersByTimeAsync(999);
    expect(statuses.at(-1)?.[0]).toBe("retrying");
    await vi.advanceTimersByTimeAsync(1);
    expect(statuses.at(-1)?.[0]).toBe("closed");
  });

  it("stops quietly when aborted while open", async () => {
    /** The run. */
    const { controller, items, statuses, done } = run((signal) =>
      waiting(signal, 1)
    );

    await vi.waitFor(() => expect(items).toEqual([1]));
    controller.abort();
    await done;

    expect(statuses.map(([status]) => status)).toEqual(["connecting", "open"]);
  });

  it("stops waiting for a retry when aborted", async () => {
    vi.useFakeTimers();
    /** Opens a failing stream. */
    const open = vi.fn(() => failing(new Error("down")));
    /** The run. */
    const { controller, statuses, done } = run(open, { retryDelay: 60_000 });

    await vi.advanceTimersByTimeAsync(0);
    expect(statuses.at(-1)?.[0]).toBe("retrying");
    controller.abort();
    await done;

    expect(open).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("does not report closed when aborted as the stream ends", async () => {
    /** Stops the stream. */
    const controller = new AbortController();
    /** Statuses received. */
    const statuses: RetryStreamStatus[] = [];

    await retryStream({
      /**
       * Opens a one-item stream.
       *
       * @returns The stream.
       */
      open: () => ended(1),
      signal: controller.signal,
      /** Aborts on the first item. */
      onItem: () => controller.abort(),
      /**
       * Records the status.
       *
       * @param status - The status.
       * @returns The new count.
       */
      onStatus: (status) => statuses.push(status),
    });

    expect(statuses).toEqual(["connecting", "open"]);
  });

  it("works without onStatus", async () => {
    /** Items received. */
    const items: number[] = [];

    await retryStream({
      /**
       * Opens a one-item stream.
       *
       * @returns The stream.
       */
      open: () => ended(1),
      signal: new AbortController().signal,
      /**
       * Records the item.
       *
       * @param item - The item.
       * @returns The new count.
       */
      onItem: (item) => items.push(item),
    });

    expect(items).toEqual([1]);
  });

  it("does not open an aborted stream", async () => {
    /** Opens the stream. */
    const open = vi.fn(() => ended(1));

    await retryStream({
      open,
      signal: AbortSignal.abort(),
      onItem: vi.fn(),
    });

    expect(open).not.toHaveBeenCalled();
  });
});
