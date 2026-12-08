import { afterEach, describe, expect, it, vi } from "vitest";

import { randomUuid } from "./random";

/** A version 4, variant 1 UUID in lower case. */
const uuidV4 =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe("randomUuid", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("returns a version 4 UUID", () => {
    expect(randomUuid()).toMatch(uuidV4);
  });

  it("returns a different UUID each time", () => {
    /** Many UUIDs. */
    const uuids = new Set(Array.from({ length: 1000 }, randomUuid));
    expect(uuids.size).toBe(1000);
  });

  it("sets the version and variant bits over the random bytes", () => {
    vi.spyOn(crypto, "getRandomValues").mockImplementation((array) => {
      (array as Uint8Array).fill(0xff);
      return array;
    });
    expect(randomUuid()).toBe("ffffffff-ffff-4fff-bfff-ffffffffffff");
  });

  it("works without crypto.randomUUID, as in an insecure context", () => {
    vi.stubGlobal("crypto", {
      getRandomValues: crypto.getRandomValues.bind(crypto),
    });
    expect(randomUuid()).toMatch(uuidV4);
  });
});
