/**
 * Retries the given asynchronous function multiple times until the promise is
 * fulfilled or until the number of attempts reaches the number of retries.
 *
 * @param fn - the asynchronous function to call
 * @param retries - the max number of attempts to use
 * @param delayMs - optional delay (in milliseconds) between each failed attempt
 * @returns the result of the asynchronous function or error thrown by the
 * function
 */
export default async function retryAsync<T>(
  fn: () => Promise<T>,
  retries = 3,
  delayMs?: number
): Promise<T> {
  /** Number of failed attempts so far. */
  let attempt = 0;
  /** Result of the first successful attempt; `undefined` until one succeeds. */
  let res: T | undefined = undefined;
  while (attempt < retries) {
    try {
      res = await fn();
      break;
    } catch (error) {
      attempt++;
      if (attempt === retries) throw error;
      if (delayMs && delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  if (res !== undefined) {
    return res;
  } else {
    // This line should never be reached, but TypeScript requires a return or throw
    throw new Error("retryAsync: Unexpected execution path");
  }
}
