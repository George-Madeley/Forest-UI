import { afterEach, describe, expect, it, vi } from "vitest";

import retryAsync from "./retryAsync";

/**
 * Creates a mock that rejects a number of times before resolving.
 *
 * @param failures - Number of rejections before the first success.
 * @returns The mock async function.
 */
function failingTimes(failures: number) {
  /** Number of calls so far. */
  let calls = 0;
  return vi.fn(async () => {
    calls++;
    if (calls <= failures) throw new Error(`failure ${calls}`);
    return "ok";
  });
}

describe("retryAsync", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("resolves with the first successful result without retrying", async () => {
    /** Function that succeeds at once. */
    const fn = failingTimes(0);

    await expect(retryAsync(fn)).resolves.toBe("ok");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("retries until the function succeeds", async () => {
    /** Function that fails twice, then succeeds. */
    const fn = failingTimes(2);

    await expect(retryAsync(fn)).resolves.toBe("ok");
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("rejects with the last error after the given number of attempts", async () => {
    /** Function that always fails. */
    const fn = failingTimes(Infinity);

    await expect(retryAsync(fn, 2)).rejects.toThrow("failure 2");
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("makes three attempts by default", async () => {
    /** Function that always fails. */
    const fn = failingTimes(Infinity);

    await expect(retryAsync(fn)).rejects.toThrow("failure 3");
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it.each([0, -1, NaN])(
    "makes one attempt when retries is %s",
    async (retries) => {
      /** Function that always fails. */
      const failing = failingTimes(Infinity);
      /** Function that succeeds at once. */
      const succeeding = failingTimes(0);

      await expect(retryAsync(failing, retries)).rejects.toThrow("failure 1");
      expect(failing).toHaveBeenCalledTimes(1);
      await expect(retryAsync(succeeding, retries)).resolves.toBe("ok");
    }
  );

  it("resolves falsy results other than undefined", async () => {
    await expect(retryAsync(async () => 0)).resolves.toBe(0);
    await expect(retryAsync(async () => null)).resolves.toBeNull();
  });

  it("resolves with undefined when fn resolves to undefined", async () => {
    /** Function that succeeds without a result. */
    const fn = vi.fn(async () => undefined);

    await expect(retryAsync(fn)).resolves.toBeUndefined();
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("waits delayMs between failed attempts", async () => {
    vi.useFakeTimers();
    /** Function that fails once, then succeeds. */
    const fn = failingTimes(1);
    /** The pending retry. */
    const result = retryAsync(fn, 3, 1000);

    await vi.advanceTimersByTimeAsync(999);
    expect(fn).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toBe("ok");
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("does not wait after the last attempt", async () => {
    vi.useFakeTimers();
    /** Function that always fails. */
    const fn = failingTimes(Infinity);
    /** The pending retry, with its rejection observed straight away. */
    const result = retryAsync(fn, 2, 1000).catch((error: Error) => error);

    await vi.advanceTimersByTimeAsync(1000);

    expect(await result).toEqual(new Error("failure 2"));
    expect(vi.getTimerCount()).toBe(0);
  });
});
