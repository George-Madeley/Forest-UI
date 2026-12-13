import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import { getFormSeverityStore } from "../../utils/formSeverityStore";
import useFieldSeverity from "./useFieldSeverity";

describe("useFieldSeverity", () => {
  it("is undefined without a form", () => {
    expect(renderHook(() => useFieldSeverity("ssid")).result.current).toBe(
      undefined
    );
  });

  it("follows the field's entry and ignores other fields'", () => {
    /** How often the hook's component rendered. */
    let renders = 0;
    /** The hook's result. */
    const { result } = renderHook(() => {
      renders += 1;
      /** The form. */
      const { control } = useForm();
      return { control, entry: useFieldSeverity("ssid", control) };
    });
    /** The form's store. */
    const store = getFormSeverityStore(result.current.control);

    act(() => store.set("ssid", { severity: "warning", message: "Hidden" }));
    expect(result.current.entry).toEqual({
      severity: "warning",
      message: "Hidden",
    });
    /** Renders after the field's change. */
    const after = renders;
    act(() => store.set("channel", { severity: "info" }));

    expect(renders).toBe(after);
  });
});
