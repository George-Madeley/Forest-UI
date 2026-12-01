import { describe, expect, it } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useLocalStorage from "./useLocalStorage";

describe("useLocalStorage", () => {
  it("stores the value as JSON in localStorage only", () => {
    /** The rendered hook. */
    const { result } = renderHook(() =>
      useLocalStorage<string>("key", "initial")
    );

    act(() => result.current[1]("changed"));

    expect(localStorage.getItem("key")).toBe('"changed"');
    expect(sessionStorage.getItem("key")).toBeNull();
    expect(result.current[0]).toBe("changed");
  });

  it("reads an existing value from localStorage", () => {
    localStorage.setItem("key", JSON.stringify({ a: 1 }));

    expect(
      renderHook(() => useLocalStorage<object>("key", {})).result.current[0]
    ).toEqual({ a: 1 });
  });

  it("remove deletes the key from localStorage", () => {
    localStorage.setItem("key", JSON.stringify("stored"));
    /** The rendered hook. */
    const { result } = renderHook(() =>
      useLocalStorage<string>("key", "initial")
    );

    act(() => result.current[2]());

    expect(localStorage.getItem("key")).toBeNull();
    expect(result.current[0]).toBe("initial");
  });
});
