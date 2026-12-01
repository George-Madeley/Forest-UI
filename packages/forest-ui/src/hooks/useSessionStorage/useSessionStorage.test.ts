import { describe, expect, it } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useSessionStorage from "./useSessionStorage";

describe("useSessionStorage", () => {
  it("stores the value as JSON in sessionStorage only", () => {
    /** The rendered hook. */
    const { result } = renderHook(() =>
      useSessionStorage<string>("key", "initial")
    );

    act(() => result.current[1]("changed"));

    expect(sessionStorage.getItem("key")).toBe('"changed"');
    expect(localStorage.getItem("key")).toBeNull();
    expect(result.current[0]).toBe("changed");
  });

  it("reads an existing value from sessionStorage", () => {
    sessionStorage.setItem("key", JSON.stringify({ a: 1 }));

    expect(
      renderHook(() => useSessionStorage<object>("key", {})).result.current[0]
    ).toEqual({ a: 1 });
  });

  it("remove deletes the key from sessionStorage", () => {
    sessionStorage.setItem("key", JSON.stringify("stored"));
    /** The rendered hook. */
    const { result } = renderHook(() =>
      useSessionStorage<string>("key", "initial")
    );

    act(() => result.current[2]());

    expect(sessionStorage.getItem("key")).toBeNull();
    expect(result.current[0]).toBe("initial");
  });
});
