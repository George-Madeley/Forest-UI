import { describe, expect, it } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import FormSeverityProvider from "../../providers/FormSeverityProvider";
import useFormSeverity from "./useFormSeverity";

describe("useFormSeverity", () => {
  it("throws outside a FormSeverityProvider", () => {
    expect(() => renderHook(() => useFormSeverity())).toThrow(
      "useFormSeverity must be used in a FormSeverityProvider"
    );
  });

  it("sets and clears the fields' severities", () => {
    /** The hook's result. */
    const { result } = renderHook(() => useFormSeverity(), {
      wrapper: FormSeverityProvider,
    });

    act(() => result.current.setSeverity("ssid", "warning", "Hidden"));
    act(() => result.current.setSeverity("channel", "info"));
    expect([...result.current.severities]).toEqual([
      ["ssid", { severity: "warning", message: "Hidden" }],
      ["channel", { severity: "info", message: undefined }],
    ]);
    act(() => result.current.clearSeverity("ssid"));
    expect([...result.current.severities.keys()]).toEqual(["channel"]);
    act(() => result.current.clearSeverity());

    expect(result.current.severities.size).toBe(0);
  });

  it("keeps its setters while the severities change", () => {
    /** The hook's result. */
    const { result } = renderHook(() => useFormSeverity(), {
      wrapper: FormSeverityProvider,
    });
    /** The setters before the change. */
    const { setSeverity, clearSeverity } = result.current;

    act(() => setSeverity("ssid", "warning", "Hidden"));

    expect(result.current.setSeverity).toBe(setSeverity);
    expect(result.current.clearSeverity).toBe(clearSeverity);
  });
});
