/** How {@link readFile} reads a file, and so what it resolves to. */
export type ReadFileAs = "text" | "arrayBuffer" | "dataUrl";

/** Options of {@link readFile}. */
export interface ReadFileOptions {
  /** Text encoding for `"text"`, such as `"iso-8859-1"`. Defaults to UTF-8. */
  encoding?: string;
  /**
   * Aborts the read; the promise then rejects with the signal's reason. Use it
   * to stop reading a large file when the component unmounts.
   */
  signal?: AbortSignal;
}

/**
 * Reads a file, such as one from a file input or a drop, as text.
 *
 * @param file - The file or blob to read.
 * @param as - `"text"`.
 * @param options - The text encoding and an abort signal.
 * @returns The file's text.
 */
export function readFile(
  file: Blob,
  as: "text",
  options?: ReadFileOptions
): Promise<string>;
/**
 * Reads a file, such as one from a file input or a drop, as raw bytes.
 *
 * @param file - The file or blob to read.
 * @param as - `"arrayBuffer"`.
 * @param options - An abort signal.
 * @returns The file's bytes.
 */
export function readFile(
  file: Blob,
  as: "arrayBuffer",
  options?: ReadFileOptions
): Promise<ArrayBuffer>;
/**
 * Reads a file, such as one from a file input or a drop, as a `data:` URL, e.g. for an image preview.
 *
 * @param file - The file or blob to read.
 * @param as - `"dataUrl"`.
 * @param options - An abort signal.
 * @returns The file as a base64 `data:` URL.
 */
export function readFile(
  file: Blob,
  as: "dataUrl",
  options?: ReadFileOptions
): Promise<string>;
/**
 * Reads a file, such as one from a file input or a drop, with a `FileReader`.
 *
 * @param file - The file or blob to read.
 * @param as - What to read it as.
 * @param options - The text encoding and an abort signal.
 * @returns The file's contents.
 */
export function readFile(
  file: Blob,
  as: ReadFileAs,
  options?: ReadFileOptions
): Promise<string | ArrayBuffer>;
export function readFile(
  file: Blob,
  as: ReadFileAs,
  { encoding, signal }: ReadFileOptions = {}
): Promise<string | ArrayBuffer> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }
    /** Reads the file. */
    const reader = new FileReader();
    /** Aborts the read when the signal fires. */
    const onAbort = () => {
      reader.abort();
      reject(signal?.reason);
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    /** Resolves with the contents. */
    reader.onload = () => {
      signal?.removeEventListener("abort", onAbort);
      resolve(reader.result as string | ArrayBuffer);
    };
    /** Rejects with the reader's error. */
    reader.onerror = () => {
      signal?.removeEventListener("abort", onAbort);
      reject(reader.error);
    };
    if (as === "text") reader.readAsText(file, encoding);
    else if (as === "arrayBuffer") reader.readAsArrayBuffer(file);
    else reader.readAsDataURL(file);
  });
}
