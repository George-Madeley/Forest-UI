/**
 * Options of {@link retryAsync}.
 */
export interface RetryAsyncOptions {
  /**
   * The max number of attempts. `fn` is always called at least once, even
   * when this is less than 1.
   * @default 3
   */
  retries?: number;
  /**
   * Milliseconds to wait after each failed attempt, or a function of the
   * retry's number (from 1) and the error, such as {@link exponentialBackoff}.
   * @default 0
   */
  delay?: number | ((attempt: number, error: unknown) => number);
  /**
   * Stops the retries when aborted: `retryAsync` rejects with the signal's
   * reason before the next attempt, or at once while waiting. An attempt that
   * fails after the abort throws its own error.
   */
  signal?: AbortSignal;
  /**
   * Whether an error is retried; one that isn't is thrown at once.
   * @default Every error is retried.
   */
  shouldRetry?: (error: unknown) => boolean;
}

/**
 * Options of {@link exponentialBackoff}.
 */
export interface ExponentialBackoffOptions {
  /**
   * Milliseconds before the first retry.
   * @default 500
   */
  initial?: number;
  /**
   * How much longer each wait is than the last.
   * @default 2
   */
  factor?: number;
  /**
   * The longest wait, in milliseconds.
   * @default 30000
   */
  max?: number;
  /**
   * Whether to wait a random time between 0 and the computed delay ("full
   * jitter"), so many clients that failed together don't retry together.
   * @default true
   */
  jitter?: boolean;
}

/**
 * Builds a delay that grows exponentially with each retry, for the `delay` of
 * `retryAsync` or the `retryDelay` of `retryStream`.
 *
 * @param options - See {@link ExponentialBackoffOptions}.
 * @param options.initial - Milliseconds before the first retry.
 * @param options.factor - How much longer each wait is than the last.
 * @param options.max - The longest wait, in milliseconds.
 * @param options.jitter - Whether to randomise each wait.
 * @returns The delay in milliseconds of a retry, from its number (from 1).
 *
 * @example
 * ```ts
 * await retryAsync(fetchStatus, { retries: 5, delay: exponentialBackoff() });
 * ```
 */
export function exponentialBackoff({
  initial = 500,
  factor = 2,
  max = 30000,
  jitter = true,
}: ExponentialBackoffOptions = {}): (attempt: number) => number {
  return (attempt) => {
    /** The capped delay before jitter. */
    const delay = Math.min(max, initial * factor ** Math.max(0, attempt - 1));
    return jitter ? Math.random() * delay : delay;
  };
}

/**
 * Waits, rejecting with the signal's reason as soon as it aborts.
 *
 * @param ms - The delay in milliseconds.
 * @param signal - Cuts the wait short.
 */
function wait(ms: number, signal: AbortSignal | undefined): Promise<void> {
  return new Promise((resolve, reject) => {
    /** Stops waiting when the signal aborts. */
    const abort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    /** Ends the wait. */
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", abort, { once: true });
  });
}

/**
 * Retries the given asynchronous function until the promise is fulfilled, or
 * the number of attempts reaches `retries`.
 *
 * @param fn - The asynchronous function to call.
 * @param options - See {@link RetryAsyncOptions}.
 * @returns The result of the function, or the error it last threw.
 *
 * @example
 * ```ts
 * const status = await retryAsync(fetchStatus, {
 *   retries: 5,
 *   delay: exponentialBackoff(),
 *   signal: controller.signal,
 * });
 * ```
 */
export default function retryAsync<T>(
  fn: () => Promise<T>,
  options?: RetryAsyncOptions
): Promise<T>;
/**
 * Retries the given asynchronous function multiple times until the promise is
 * fulfilled or until the number of attempts reaches the number of retries.
 *
 * @param fn - the asynchronous function to call
 * @param retries - the max number of attempts to use. `fn` is always called
 * at least once, even when this is less than 1. Defaults to 3.
 * @param delayMs - optional delay (in milliseconds) between each failed attempt.
 * Defaults to 0.
 * @returns the result of the asynchronous function or error thrown by the
 * function
 */
export default function retryAsync<T>(
  fn: () => Promise<T>,
  retries?: number,
  delayMs?: number
): Promise<T>;
/**
 * Implements both forms of {@link retryAsync}.
 *
 * @param fn - The asynchronous function to call.
 * @param optionsOrRetries - The options, or the number of attempts.
 * @param delayMs - With a number of attempts: the delay between them.
 * @returns The result of the function, or the error it last threw.
 */
export default async function retryAsync<T>(
  fn: () => Promise<T>,
  optionsOrRetries?: RetryAsyncOptions | number,
  delayMs?: number
): Promise<T> {
  /** The options, from either form. */
  const {
    retries = 3,
    delay = 0,
    signal,
    shouldRetry = () => true,
  }: RetryAsyncOptions = typeof optionsOrRetries === "object"
    ? optionsOrRetries
    : { retries: optionsOrRetries, delay: delayMs };
  /** Attempts to make; `NaN` and values below 1 still make one. */
  const attempts = retries >= 1 ? retries : 1;
  /** Number of the current attempt, from 1. */
  let attempt = 1;
  for (; ; attempt++) {
    signal?.throwIfAborted();
    try {
      return await fn();
    } catch (error) {
      if (attempt >= attempts || signal?.aborted || !shouldRetry(error)) {
        throw error;
      }
      /** Milliseconds to wait before the next attempt. */
      const ms = typeof delay === "function" ? delay(attempt, error) : delay;
      if (ms > 0) await wait(ms, signal);
    }
  }
}
