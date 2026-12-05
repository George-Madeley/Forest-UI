import { describe, expect, expectTypeOf, it } from "vitest";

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

  it("infers widened types from the initial state", () => {
    /** The hook rendered with plain and lazy initial states. */
    const { result } = renderHook(() => ({
      count: useLocalStorage("count", 0),
      lazy: useLocalStorage("lazy", () => "a"),
      flag: useLocalStorage("flag", false),
      theme: useLocalStorage<"light" | "dark">("theme", "light"),
    }));

    expectTypeOf(result.current.count[0]).toEqualTypeOf<number>();
    expectTypeOf(result.current.lazy[0]).toEqualTypeOf<string>();
    expectTypeOf(result.current.flag[0]).toEqualTypeOf<boolean>();
    expectTypeOf(result.current.theme[0]).toEqualTypeOf<"light" | "dark">();

    act(() => {
      result.current.count[1](1);
      result.current.lazy[1]("b");
      result.current.flag[1](true);
    });

    expect(result.current.count[0]).toBe(1);
    expect(result.current.lazy[0]).toBe("b");
    expect(result.current.flag[0]).toBe(true);
  });

  it("rejects bigint, which JSON can't store", () => {
    renderHook(() => {
      // @ts-expect-error bigint isn't JSON serialisable
      useLocalStorage("big", 1n);
      // @ts-expect-error bigint isn't JSON serialisable
      useLocalStorage<bigint>("big", () => 1n);
    });
  });
});
