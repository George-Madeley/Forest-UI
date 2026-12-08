/** A successful {@link Result}. */
export interface Ok<T> {
  /** Always `true`; narrows a {@link Result} to `Ok`. */
  ok: true;
  /** The value produced. */
  value: T;
}

/** A failed {@link Result}. */
export interface Err<E> {
  /** Always `false`; narrows a {@link Result} to `Err`. */
  ok: false;
  /** What went wrong. */
  error: E;
}

/**
 * The outcome of an operation that can fail: a value or an error, told apart by `ok`. Unlike a thrown error, the
 * failure is part of the type, and it is a plain object, so it survives serialisation, e.g. from a route loader.
 */
export type Result<T, E = unknown> = Ok<T> | Err<E>;

/**
 * Wraps a value in a successful {@link Result}.
 *
 * @param value - The value produced.
 * @returns `{ ok: true, value }`.
 */
export function ok<T>(value: T): Ok<T> {
  return { ok: true, value };
}

/**
 * Wraps an error in a failed {@link Result}.
 *
 * @param error - What went wrong.
 * @returns `{ ok: false, error }`.
 */
export function err<E>(error: E): Err<E> {
  return { ok: false, error };
}

/**
 * Checks whether a {@link Result} succeeded, narrowing it to {@link Ok}.
 *
 * @param result - The result to check.
 * @returns `true` if it holds a value.
 */
export function isOk<T, E>(result: Result<T, E>): result is Ok<T> {
  return result.ok;
}

/**
 * Checks whether a {@link Result} failed, narrowing it to {@link Err}.
 *
 * @param result - The result to check.
 * @returns `true` if it holds an error.
 */
export function isErr<T, E>(result: Result<T, E>): result is Err<E> {
  return !result.ok;
}

/**
 * Runs a function and captures its outcome as a {@link Result} instead of throwing, e.g. in a route loader.
 *
 * @param fn - The function to run; it may be async.
 * @returns `ok` with what `fn` returned or resolved to, or `err` with what it threw or rejected with.
 */
export async function attempt<T>(
  fn: () => T | Promise<T>
): Promise<Result<Awaited<T>>> {
  try {
    return ok(await fn());
  } catch (error) {
    return err(error);
  }
}
