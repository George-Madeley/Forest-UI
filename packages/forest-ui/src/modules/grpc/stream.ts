import { useState } from "react";

import { isConnectionError } from "./errors";

/**
 * The state of a stream opened by `useGrpcStream`:
 * - `connecting`: the call is made and no message has arrived yet
 * - `open`: a message has arrived
 * - `retrying`: the call failed and is made again after `retryDelay`
 * - `closed`: the server ended the stream, or the hook is disabled
 * - `error`: the call failed and is not retried
 */
export type GrpcStreamStatus =
  | "connecting"
  | "open"
  | "retrying"
  | "closed"
  | "error";

/**
 * When a failed stream is opened again.
 */
export interface GrpcStreamRetryOptions {
  /**
   * Milliseconds to wait before each retry, or a function of the retry's
   * number (from 1) and the error.
   * @default 1000
   */
  retryDelay?: number | ((attempt: number, error: unknown) => number);
  /**
   * Retries allowed in a row; the count restarts when a message arrives.
   * @default Infinity
   */
  maxRetries?: number;
  /**
   * Whether an error is retried.
   * @default isConnectionError
   */
  shouldRetry?: (error: unknown) => boolean;
}

/**
 * Options for `runStream`.
 */
interface RunStreamOptions<Response> extends GrpcStreamRetryOptions {
  /** Makes the call. */
  open: (signal: AbortSignal) => AsyncIterable<Response>;
  /** Ends the stream, and the retries, when aborted. */
  signal: AbortSignal;
  /** Receives each message. */
  onMessage: (message: Response) => void;
  /** Receives each change of status, the error, and the retry's number. */
  onStatus: (status: GrpcStreamStatus, error: unknown, attempt: number) => void;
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
 * Reads a server stream until it ends, fails or is aborted, opening it again
 * after errors that `shouldRetry` accepts. It never rejects: errors are
 * reported through `onStatus`.
 *
 * @param options - The call, the callbacks and the retry options.
 */
export async function runStream<Response>(
  options: RunStreamOptions<Response>
): Promise<void> {
  /** The options, with the retry defaults. */
  const {
    open,
    signal,
    onMessage,
    onStatus,
    retryDelay = 1000,
    maxRetries = Infinity,
    shouldRetry = isConnectionError,
  } = options;
  /** Retries made since the last message. */
  let attempt = 0;

  while (!signal.aborted) {
    onStatus("connecting", undefined, attempt);
    try {
      for await (const message of open(signal)) {
        attempt = 0;
        onStatus("open", undefined, attempt);
        onMessage(message);
      }
      if (!signal.aborted) onStatus("closed", undefined, attempt);
      return;
    } catch (error) {
      if (signal.aborted) return;
      if (attempt >= maxRetries || !shouldRetry(error)) {
        onStatus("error", error, attempt);
        return;
      }
      attempt += 1;
      onStatus("retrying", error, attempt);
      await wait(
        typeof retryDelay === "function"
          ? retryDelay(attempt, error)
          : retryDelay,
        signal
      );
    }
  }
}

/**
 * Serialises a message for comparison: the JSON of its value, with bigints as
 * strings.
 *
 * @param value - The message or request.
 * @returns The key.
 */
export function messageKey(value: unknown): string {
  return JSON.stringify(value, (_, item: unknown) =>
    typeof item === "bigint" ? `${item}n` : item
  );
}

/**
 * Keeps the first of a run of values that are equal by `messageKey`, so a new
 * object with the same contents does not count as a change.
 *
 * @param value - The value, possibly a new object each render.
 * @returns The value, the same object while its contents are unchanged.
 */
export function useStableValue<T>(value: T): T {
  /** The key of `value`. */
  const key = messageKey(value);
  /** The value kept, with its key. */
  const [stable, setStable] = useState({ key, value });
  if (stable.key === key) return stable.value;
  setStable({ key, value });
  return value;
}
