import { describe, expect, it } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import FormSeverityProvider, {
  createFormSeverityStore,
} from "../../providers/FormSeverityProvider";
import useFieldSeverity from "./useFieldSeverity";

describe("useFieldSeverity", () => {
  it("is undefined outside a FormSeverityProvider", () => {
    expect(renderHook(() => useFieldSeverity("ssid")).result.current).toBe(
      undefined
    );
  });

  it("follows the field's entry and ignores other fields'", () => {
    /** The store. */
    const store = createFormSeverityStore();
    /** How often the hook's component rendered. */
    let renders = 0;
    /** The hook's result. */
    const { result } = renderHook(
      () => {
        renders += 1;
        return useFieldSeverity("ssid");
      },
      {
        /**
         * Puts the hook in a provider with the store.
         *
         * @param props - The component props.
         * @param props.children - The hook's component.
         * @returns The provider.
         */
        wrapper: ({ children }) => (
          <FormSeverityProvider store={store}>{children}</FormSeverityProvider>
        ),
      }
    );

    act(() => store.set("ssid", { severity: "warning", message: "Hidden" }));
    expect(result.current).toEqual({ severity: "warning", message: "Hidden" });
    /** Renders after the field's change. */
    const after = renders;
    act(() => store.set("channel", { severity: "info" }));

    expect(renders).toBe(after);
  });
});
