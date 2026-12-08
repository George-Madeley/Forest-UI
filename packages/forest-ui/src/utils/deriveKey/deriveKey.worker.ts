import { deriveKeyBits, DeriveKeyParams } from "./deriveKeyBits";

/** Derives the requested key and posts it back, or the error. */
self.onmessage = async (event: MessageEvent<DeriveKeyParams>) => {
  try {
    /** The derived key. */
    const key = await deriveKeyBits(event.data);
    self.postMessage({ key }, { transfer: [key.buffer] });
  } catch (error) {
    self.postMessage({ error });
  }
};
