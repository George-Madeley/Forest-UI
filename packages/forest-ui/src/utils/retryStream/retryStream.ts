/**
 * The state of a stream read by `retryStream`:
 * - `connecting`: the stream is opened and no item has arrived yet
 * - `open`: an item has arrived
 * - `retrying`: the stream failed and is opened again after `retryDelay`
 * - `closed`: the stream ended
 * - `error`: the stream failed and is not retried
 */
export type RetryStreamStatus =
  | "connecting"
  | "open"
  | "retrying"
  | "closed"
  | "error";

/**
 * When a failed stream is opened again.
 */
export interface RetryStreamRetryOptions {
  /**
   * Milliseconds to wait before each retry, or a function of the retry's
   * number (from 1) and the error.
   * @default 1000
   */
  retryDelay?: number | ((attempt: number, error: unknown) => number);
  /**
   * Retries allowed in a row; the count restarts when an item arrives.
   * @default Infinity
   */
  maxRetries?: number;
  /**
   * Whether an error is retried; one that isn't ends the stream with the
   * `error` status.
   * @default Every error is retried.
   */
  shouldRetry?: (error: unknown) => boolean;
}

/**
 * Options for `retryStream`.
 */
export interface RetryStreamOptions<Item> extends RetryStreamRetryOptions {
  /**
   * Opens the stream; called again for each retry.
   * @param signal - Aborted when the stream should stop.
   * @returns The stream's items.
   */
  open: (signal: AbortSignal) => AsyncIterable<Item>;
  /** Ends the stream, and the retries, when aborted. */
  signal: AbortSignal;
  /**
   * Receives each item.
   * @param item - The item.
   */
  onItem: (item: Item) => void;
  /**
   * Receives each change of status.
   * @param status - The new status.
   * @param error - The error behind a `retrying` or `error` status.
   * @param attempt - The retry's number; `0` before any retry.
   */
  onStatus?: (
    status: RetryStreamStatus,
    error: unknown,
    attempt: number
  ) => void;
}

/**
 * Resolves after a delay, or as soon as the signal aborts.
 *
 * @param ms - The delay in milliseconds.
 * @param signal - Cuts the delay short.
 * @returns A promise that resolves when either happens.
 */
function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    /** The pending timer. */
    const timer = setTimeout(done, ms);
    signal.addEventListener("abort", done, { once: true });
    /** Clears the timer and the listener, then resolves. */
    function done() {
      clearTimeout(timer);
      signal.removeEventListener("abort", done);
      resolve();
    }
  });
}

/**
 * Reads an async iterable until it ends, fails or is aborted, opening it again
 * after errors that `shouldRetry` accepts. Unlike `retryAsync`, which retries a
 * promise a fixed number of times, the count of retries restarts with every
 * item. It never rejects: errors are reported through `onStatus`.
 *
 * @param options - The stream, the callbacks and the retry options.
 * @returns A promise that resolves once the stream has stopped.
 */
export default async function retryStream<Item>(
  options: RetryStreamOptions<Item>
): Promise<void> {
  /** The options, with the retry defaults. */
  const {
    open,
    signal,
    onItem,
    onStatus,
    retryDelay = 1000,
    maxRetries = Infinity,
    shouldRetry = () => true,
  } = options;
  /** Retries made since the last item. */
  let attempt = 0;

  while (!signal.aborted) {
    onStatus?.("connecting", undefined, attempt);
    try {
      for await (const item of open(signal)) {
        attempt = 0;
        onStatus?.("open", undefined, attempt);
        onItem(item);
      }
      if (!signal.aborted) onStatus?.("closed", undefined, attempt);
      return;
    } catch (error) {
      if (signal.aborted) return;
      if (attempt >= maxRetries || !shouldRetry(error)) {
        onStatus?.("error", error, attempt);
        return;
      }
      attempt += 1;
      onStatus?.("retrying", error, attempt);
      await wait(
        typeof retryDelay === "function"
          ? retryDelay(attempt, error)
          : retryDelay,
        signal
      );
    }
  }
}
