import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useStorage from "./useStorage";

/**
 * Renders the hook against `localStorage`.
 *
 * @param key - The storage key.
 * @param initialState - The value used when nothing is stored.
 * @returns The render result.
 */
const renderStorage = <T extends string | number | object>(
  key: string,
  initialState: T | (() => T)
) => renderHook(() => useStorage<T>(key, initialState, localStorage));

describe("useStorage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns the initial value when nothing is stored, without writing it", () => {
    /** The rendered hook. */
    const { result } = renderStorage<string>("key", "initial");

    expect(result.current[0]).toBe("initial");
    expect(localStorage.getItem("key")).toBeNull();
  });

  it("calls a lazy initial value once", () => {
    /** Lazy initial value. */
    const init = vi.fn(() => "lazy");
    /** The rendered hook. */
    const { result, rerender } = renderStorage("key", init);

    rerender();

    expect(result.current[0]).toBe("lazy");
    expect(init).toHaveBeenCalledOnce();
  });

  it("reads an existing stored value", () => {
    localStorage.setItem("key", JSON.stringify({ a: 1 }));

    expect(renderStorage("key", {}).result.current[0]).toEqual({ a: 1 });
  });

  // Consumers' saved data depends on this format: changing it needs a migration.
  it("stores the value as JSON under the key as given", () => {
    /** The rendered hook. */
    const { result } = renderStorage("settings", { theme: "light" });

    act(() => result.current[1]({ theme: "dark" }));

    expect(localStorage.getItem("settings")).toBe('{"theme":"dark"}');
    expect(result.current[0]).toEqual({ theme: "dark" });
  });

  it("accepts an updater function", () => {
    /** The rendered hook. */
    const { result } = renderStorage<number>("count", 1);

    act(() => result.current[1]((previous) => previous + 1));
    act(() => result.current[1]((previous) => previous + 1));

    expect(result.current[0]).toBe(3);
  });

  it("remove deletes the key and returns to the initial value", () => {
    /** The rendered hook. */
    const { result } = renderStorage<string>("key", "initial");
    act(() => result.current[1]("changed"));

    act(() => result.current[2]());

    expect(localStorage.getItem("key")).toBeNull();
    expect(result.current[0]).toBe("initial");
  });

  it("reads invalid JSON as the initial value", () => {
    localStorage.setItem("key", "{not json");

    expect(renderStorage<string>("key", "initial").result.current[0]).toBe(
      "initial"
    );
  });

  it("keeps hooks with the same key in sync", () => {
    /** First hook. */
    const a = renderStorage<string>("shared", "initial");
    /** Second hook with the same key. */
    const b = renderStorage<string>("shared", "initial");

    act(() => a.result.current[1]("changed"));

    expect(b.result.current[0]).toBe("changed");
  });

  it("does not re-render hooks with other keys", () => {
    /** Hook with a different key. */
    const other = renderStorage("other", { v: 1 });
    /** The value before the write. */
    const before = other.result.current[0];
    /** Hook that writes. */
    const writer = renderStorage<string>("key", "initial");

    act(() => writer.result.current[1]("changed"));

    expect(other.result.current[0]).toBe(before);
  });

  it("follows writes from other tabs through the storage event", () => {
    /** The rendered hook. */
    const { result } = renderStorage<string>("key", "initial");

    act(() => {
      localStorage.setItem("key", JSON.stringify("from another tab"));
      window.dispatchEvent(
        new StorageEvent("storage", { key: "key", storageArea: localStorage })
      );
    });

    expect(result.current[0]).toBe("from another tab");
  });

  it("ignores storage events for other storage areas", () => {
    /** The rendered hook. */
    const { result } = renderStorage<string>("key", "initial");

    act(() => {
      sessionStorage.setItem("key", JSON.stringify("session"));
      window.dispatchEvent(
        new StorageEvent("storage", { key: "key", storageArea: sessionStorage })
      );
    });

    expect(result.current[0]).toBe("initial");
  });

  it("returns the same object while the stored string is unchanged", () => {
    localStorage.setItem("key", JSON.stringify({ a: 1 }));
    /** The rendered hook. */
    const { result, rerender } = renderStorage("key", {});
    /** The value from the first render. */
    const first = result.current[0];

    rerender();

    expect(result.current[0]).toBe(first);
  });

  it("keeps working in memory when storage throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    /** The rendered hook. */
    const { result } = renderStorage<string>("blocked-key", "initial");

    act(() => result.current[1]("in memory"));

    expect(result.current[0]).toBe("in memory");
  });

  it("keeps separate memory fallbacks for local and session storage", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    /** Hooks for the same key in each storage area. */
    const { result } = renderHook(() => ({
      local: useStorage<string>("shared-key", "local", localStorage),
      session: useStorage<string>("shared-key", "session", sessionStorage),
    }));

    act(() => result.current.local[1]("changed"));

    expect(result.current.local[0]).toBe("changed");
    expect(result.current.session[0]).toBe("session");
  });

  it("works in memory without a storage object", () => {
    /** The hook rendered without storage. */
    const { result } = renderHook(() =>
      useStorage<string>("no-storage-key", "initial", undefined)
    );

    act(() => result.current[1]("in memory"));

    expect(result.current[0]).toBe("in memory");
  });

  it("renders the initial value on the server, even when a value is stored", () => {
    localStorage.setItem("key", JSON.stringify("stored"));

    /**
     * Renders the stored value as text.
     *
     * @returns The value.
     */
    function Value() {
      /** The value from storage. */
      const [value] = useStorage<string>("key", "initial", localStorage);
      return value;
    }

    expect(renderToString(<Value />)).toBe("initial");
  });

  it("keeps the setter and remover stable across renders", () => {
    /** The rendered hook. */
    const { result } = renderStorage<string>("key", "initial");
    /** The setter and remover from the first render. */
    const [, set, remove] = result.current;

    act(() => set("changed"));

    expect(result.current[1]).toBe(set);
    expect(result.current[2]).toBe(remove);
  });
});
