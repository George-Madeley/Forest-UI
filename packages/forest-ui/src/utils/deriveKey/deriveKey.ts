import DeriveKeyWorker from "./deriveKey.worker?worker&inline";
import { deriveKeyBits, DeriveKeyParams } from "./deriveKeyBits";

export type { DeriveKeyParams } from "./deriveKeyBits";
export type { Pbkdf2Hash } from "./pbkdf2";

/** Options of {@link deriveKey}. */
export interface DeriveKeyOptions extends DeriveKeyParams {
  /** Stops the derivation; the promise then rejects with the signal's reason. */
  signal?: AbortSignal;
}

/** What the worker posts back. */
type WorkerReply = { key: Uint8Array } | { error: unknown };

/**
 * Derives a key from a password with PBKDF2 (RFC 8018), e.g. to seed an encryption key pair, in a web worker so the
 * page stays responsive through a high iteration count. It uses Web Crypto when the page is a secure context, else a
 * TypeScript implementation, so it also works on pages served over plain HTTP. Both give the same bytes as crypto-js's
 * `PBKDF2` with the same hash.
 *
 * Where workers aren't available, such as on the server, it derives the key on the calling thread.
 *
 * @param options - The password, salt, iterations, key length, hash and abort signal.
 * @param options.signal - Stops the derivation.
 * @returns The derived key.
 * @throws RangeError if `iterations` or `keyLength` isn't a whole number of at least 1; the signal's reason if
 * aborted.
 */
export function deriveKey({
  signal,
  ...params
}: DeriveKeyOptions): Promise<Uint8Array> {
  if (signal?.aborted) return Promise.reject(signal.reason);
  if (typeof Worker === "undefined") return deriveKeyBits(params);
  return new Promise((resolve, reject) => {
    /** The worker deriving this key. */
    const worker = new DeriveKeyWorker();
    /** Stops the worker when the signal fires. */
    const onAbort = () => {
      worker.terminate();
      reject(signal?.reason);
    };
    /** Stops the worker and stops listening for the signal. */
    const cleanUp = () => {
      worker.terminate();
      signal?.removeEventListener("abort", onAbort);
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    /** Settles with the worker's reply. */
    worker.onmessage = (event: MessageEvent<WorkerReply>) => {
      cleanUp();
      if ("key" in event.data) resolve(event.data.key);
      else reject(event.data.error);
    };
    /** Rejects when the worker fails to load or throws. */
    worker.onerror = (event) => {
      cleanUp();
      reject(new Error(event.message || "The key derivation worker failed"));
    };
    worker.postMessage(params);
  });
}
