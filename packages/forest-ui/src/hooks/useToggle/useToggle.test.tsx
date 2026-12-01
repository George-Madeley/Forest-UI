import { describe, expect, it } from "vitest";

import {
  act,
  render,
  renderHook,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import useToggle from "./useToggle";

describe("useToggle", () => {
  it.each([true, false])("starts at the initial value %s", (initial) => {
    /** The rendered hook. */
    const { result } = renderHook(() => useToggle(initial));

    expect(result.current[0]).toBe(initial);
  });

  it("toggles without an argument", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useToggle(false));

    act(() => result.current[1]());
    expect(result.current[0]).toBe(true);

    act(() => result.current[1]());
    expect(result.current[0]).toBe(false);
  });

  it("sets the given value", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useToggle(false));

    act(() => result.current[1](true));
    act(() => result.current[1](true));

    expect(result.current[0]).toBe(true);
  });

  it("toggles on each call when calls are batched", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useToggle(false));

    act(() => {
      result.current[1]();
      result.current[1]();
      result.current[1]();
    });

    expect(result.current[0]).toBe(true);
  });

  it("keeps the toggle function stable across renders", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useToggle(false));
    /** The toggle function from the first render. */
    const toggle = result.current[1];

    act(() => toggle());

    expect(result.current[1]).toBe(toggle);
  });

  it("toggles when passed directly as an event handler", async () => {
    /**
     * Button that shows and toggles the state.
     *
     * @returns The button.
     */
    function Toggle() {
      /** Current state and its toggle function. */
      const [on, toggle] = useToggle(false);
      return (
        <button onClick={toggle} type="button">
          {on ? "on" : "off"}
        </button>
      );
    }
    render(<Toggle />);

    await userEvent.click(screen.getByRole("button"));

    expect(screen.getByRole("button")).toHaveTextContent("on");
  });
});
