import "./deriveKey.worker";

import { pbkdf2Sync } from "node:crypto";

import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.restoreAllMocks();
});

/**
 * Sends the worker a message and waits for its reply.
 *
 * @param data - The message.
 * @returns The arguments the worker posted back with.
 */
async function reply(data: unknown) {
  /** Captures what the worker posts. */
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {});
  await self.onmessage?.(new MessageEvent("message", { data }));
  await vi.waitFor(() => expect(post).toHaveBeenCalled());
  return post.mock.calls[0];
}

describe("deriveKey.worker", () => {
  it("posts the derived key back, transferring its buffer", async () => {
    /** The posted message and options. */
    const [message, options] = await reply({
      password: "password",
      salt: "salt",
      iterations: 3,
      keyLength: 8,
    });
    /** The posted key. */
    const key = (message as { key: Uint8Array }).key;
    expect(Buffer.from(key).toString("hex")).toBe(
      pbkdf2Sync("password", "salt", 3, 8, "sha512").toString("hex")
    );
    expect(options).toEqual({ transfer: [key.buffer] });
  });

  it("posts the error back", async () => {
    /** The posted message. */
    const [message] = await reply({
      password: "password",
      salt: "salt",
      iterations: 0,
      keyLength: 8,
    });
    expect((message as { error: unknown }).error).toBeInstanceOf(RangeError);
  });
});
