/**
 * Retries the given asynchronous function multiple times until the promise is
 * fulfilled or until the number of attempts reaches the number of retries.
 *
 * @param fn - the asynchronous function to call
 * @param retries - the max number of attempts to use. `fn` is always called
 * at least once, even when this is less than 1.
 * @param delayMs - optional delay (in milliseconds) between each failed attempt
 * @returns the result of the asynchronous function or error thrown by the
 * function
 */
export default async function retryAsync<T>(
  fn: () => Promise<T>,
  retries = 3,
  delayMs?: number
): Promise<T> {
  /** Attempts to make; `NaN` and values below 1 still make one. */
  const attempts = retries >= 1 ? retries : 1;
  /** Number of the current attempt, from 1. */
  let attempt = 1;
  for (; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= attempts) throw error;
      if (delayMs && delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
}
