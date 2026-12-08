import { afterEach, describe, expect, expectTypeOf, it, vi } from "vitest";

import { readFile } from "./files";

/** A small JSON file, as from a file input. */
const file = new File(['{"port":8080}'], "config.json", {
  type: "application/json",
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("readFile", () => {
  it("reads text", async () => {
    /** The file's contents. */
    const text = await readFile(file, "text");
    expect(text).toBe('{"port":8080}');
    expectTypeOf(text).toEqualTypeOf<string>();
  });

  it("reads text in the given encoding", async () => {
    /** "é" in Latin-1. */
    const latin1 = new Blob([new Uint8Array([0xe9])]);
    await expect(
      readFile(latin1, "text", { encoding: "iso-8859-1" })
    ).resolves.toBe("é");
  });

  it("reads bytes", async () => {
    /** The file's bytes. */
    const buffer = await readFile(file, "arrayBuffer");
    expectTypeOf(buffer).toEqualTypeOf<ArrayBuffer>();
    expect(new TextDecoder().decode(buffer)).toBe('{"port":8080}');
  });

  it("reads a data URL", async () => {
    /** The file as a data URL. */
    const url = await readFile(file, "dataUrl");
    expect(url).toBe(`data:application/json;base64,${btoa('{"port":8080}')}`);
  });

  it("rejects with the reader's error", async () => {
    /** The error the reader reports. */
    const error = new DOMException("Unreadable", "NotReadableError");
    vi.spyOn(FileReader.prototype, "readAsText").mockImplementation(function (
      this: FileReader
    ) {
      Object.defineProperty(this, "error", { value: error });
      this.onerror?.(new ProgressEvent("error") as ProgressEvent<FileReader>);
    });
    await expect(readFile(file, "text")).rejects.toBe(error);
  });

  it("rejects with the reason when already aborted", async () => {
    /** Aborts before the read. */
    const controller = new AbortController();
    controller.abort("cancelled");
    await expect(
      readFile(file, "text", { signal: controller.signal })
    ).rejects.toBe("cancelled");
  });

  it("aborts the read when the signal fires", async () => {
    /** Aborts during the read. */
    const controller = new AbortController();
    /** Spies on the reader's abort. */
    const abort = vi.spyOn(FileReader.prototype, "abort");
    /** The pending read. */
    const read = readFile(file, "text", { signal: controller.signal });
    controller.abort("cancelled");
    await expect(read).rejects.toBe("cancelled");
    expect(abort).toHaveBeenCalled();
  });
});
