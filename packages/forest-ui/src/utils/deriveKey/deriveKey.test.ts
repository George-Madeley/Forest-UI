import { pbkdf2Sync } from "node:crypto";

import { afterEach, describe, expect, it, vi } from "vitest";

import { deriveKey } from "./deriveKey";
import type { DeriveKeyParams } from "./deriveKeyBits";

/** A worker that derives the key on this thread, and every one created. */
const { FakeWorker, workers } = vi.hoisted(() => {
  /** Every fake worker created. */
  const created: FakeWorker[] = [];

  /** A worker that derives the key on this thread, as the real one does in its own. */
  class FakeWorker {
    /** Leaves the derivation pending, so a test can abort it or fail the worker. */
    static hang = false;
    /** Receives the reply. */
    onmessage: ((event: MessageEvent) => void) | null = null;
    /** Receives load and runtime errors. */
    onerror: ((event: ErrorEvent) => void) | null = null;
    /** Records termination. */
    terminate = vi.fn();

    /** Records the worker. */
    constructor() {
      created.push(this);
    }

    /**
     * Derives the key and replies like the worker script.
     *
     * @param params - The derivation parameters.
     */
    async postMessage(params: DeriveKeyParams) {
      if (FakeWorker.hang) return;
      /** The derivation the worker script runs. */
      const { deriveKeyBits } = await import("./deriveKeyBits");
      try {
        /** The derived key. */
        const key = await deriveKeyBits(params);
        this.onmessage?.(new MessageEvent("message", { data: { key } }));
      } catch (error) {
        this.onmessage?.(new MessageEvent("message", { data: { error } }));
      }
    }
  }

  return { FakeWorker, workers: created };
});

vi.mock("./deriveKey.worker?worker&inline", () => ({ default: FakeWorker }));

/** Parameters of a quick derivation. */
const params = {
  password: "password",
  salt: "salt",
  iterations: 10,
  keyLength: 16,
};

/** The expected key for `params` with SHA-512. */
const expected = pbkdf2Sync("password", "salt", 10, 16, "sha512").toString(
  "hex"
);

afterEach(() => {
  workers.length = 0;
  FakeWorker.hang = false;
  vi.unstubAllGlobals();
});

describe("deriveKey", () => {
  it("derives the key in a worker and terminates it", async () => {
    vi.stubGlobal("Worker", FakeWorker);
    /** The derived key. */
    const key = await deriveKey(params);
    expect(Buffer.from(key).toString("hex")).toBe(expected);
    expect(workers).toHaveLength(1);
    expect(workers[0].terminate).toHaveBeenCalled();
  });

  it("rejects with the worker's error", async () => {
    vi.stubGlobal("Worker", FakeWorker);
    await expect(deriveKey({ ...params, keyLength: 0 })).rejects.toThrow(
      RangeError
    );
    expect(workers[0].terminate).toHaveBeenCalled();
  });

  it("rejects when the worker fails", async () => {
    vi.stubGlobal("Worker", FakeWorker);
    FakeWorker.hang = true;
    /** The pending derivation. */
    const derivation = deriveKey(params);
    workers[0].onerror?.(
      new ErrorEvent("error", { message: "Blocked by CSP" })
    );
    await expect(derivation).rejects.toThrow("Blocked by CSP");
    expect(workers[0].terminate).toHaveBeenCalled();
  });

  it("rejects without starting a worker when already aborted", async () => {
    vi.stubGlobal("Worker", FakeWorker);
    await expect(
      deriveKey({ ...params, signal: AbortSignal.abort("cancelled") })
    ).rejects.toBe("cancelled");
    expect(workers).toHaveLength(0);
  });

  it("terminates the worker when aborted", async () => {
    vi.stubGlobal("Worker", FakeWorker);
    FakeWorker.hang = true;
    /** Aborts during the derivation. */
    const controller = new AbortController();
    /** The pending derivation. */
    const derivation = deriveKey({ ...params, signal: controller.signal });
    controller.abort("cancelled");
    await expect(derivation).rejects.toBe("cancelled");
    expect(workers[0].terminate).toHaveBeenCalled();
  });

  it("derives on this thread where there are no workers", async () => {
    vi.stubGlobal("Worker", undefined);
    /** The derived key. */
    const key = await deriveKey(params);
    expect(Buffer.from(key).toString("hex")).toBe(expected);
    expect(workers).toHaveLength(0);
  });
});
