import { FormProvider, useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

import { act, renderHook, waitFor } from "../../../tests/utils/render";
import { StandardSchema } from "../../utils/standardSchema";
import useFormSeverity, { FormSeveritySchemas } from "./useFormSeverity";

/** The form's values. */
interface Values {
  /** The network's name. */
  ssid: string;
  /** The radio's channel. */
  channel: number;
}

/**
 * A schema that finds an issue when `check` fails.
 *
 * @param check - Whether the values pass.
 * @param path - Where the issue is.
 * @param message - What it says.
 * @returns The schema.
 */
const schemaOf = (
  check: (values: Partial<Values>) => boolean,
  path: (PropertyKey | { key: PropertyKey })[],
  message: string
): StandardSchema<Partial<Values>> => ({
  "~standard": {
    version: 1,
    vendor: "test",
    /** Checks the values. */
    validate: (value) =>
      check(value as Partial<Values>)
        ? { value: value as Partial<Values> }
        : { issues: [{ message, path }] },
  },
});

/** Warns about channels the US doesn't allow, and notes hidden SSIDs. */
const schemas: FormSeveritySchemas<Values> = {
  warning: schemaOf(
    ({ channel = 0 }) => channel <= 11,
    ["channel"],
    "Not allowed in the US"
  ),
  info: schemaOf(({ ssid }) => ssid !== "", [{ key: "ssid" }], "Hidden"),
};

describe("useFormSeverity", () => {
  it("throws without control or a FormProvider", () => {
    expect(() => renderHook(() => useFormSeverity())).toThrow(
      "useFormSeverity needs the form's control, or its FormProvider"
    );
  });

  it("sets and clears the fields' severities", () => {
    /** The hook's result. */
    const { result } = renderHook(() =>
      useFormSeverity<Values>({ control: useForm<Values>().control })
    );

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

  it("starts with defaultSeverities, without an effect", () => {
    /** The severities each render saw. */
    const seen: number[] = [];
    /** The hook's result. */
    const { result } = renderHook(() => {
      /** The hook's result. */
      const hook = useFormSeverity<Values>({
        control: useForm<Values>().control,
        defaultSeverities: {
          channel: { severity: "info", message: "Auto" },
          root: { severity: "warning", message: "Offline" },
          // @ts-expect-error -- not a field of the form
          nope: { severity: "info" },
        },
      });
      seen.push(hook.severities.size);
      return hook;
    });

    expect(seen[0]).toBe(3);
    act(() => result.current.clearSeverity("channel"));
    expect(result.current.severities.has("channel")).toBe(false);
  });

  it("keeps its setters while the severities change", () => {
    /** The hook's result. */
    const { result } = renderHook(() =>
      useFormSeverity({ control: useForm().control })
    );
    /** The setters before the change. */
    const { setSeverity, clearSeverity } = result.current;

    act(() => setSeverity("ssid", "warning", "Hidden"));

    expect(result.current.setSeverity).toBe(setSeverity);
    expect(result.current.clearSeverity).toBe(clearSeverity);
  });

  it("checks the schemas on every change, and clears theirs on unmount", async () => {
    /** The hook's result. */
    const { result, unmount } = renderHook(() => {
      /** The form. */
      const form = useForm<Values>({
        defaultValues: { ssid: "", channel: 13 },
      });
      return { form, ...useFormSeverity({ control: form.control, schemas }) };
    });

    await waitFor(() =>
      expect([...result.current.severities]).toEqual([
        ["channel", { severity: "warning", message: "Not allowed in the US" }],
        ["ssid", { severity: "info", message: "Hidden" }],
      ])
    );
    act(() => result.current.form.setValue("channel", 6));
    await waitFor(() =>
      expect([...result.current.severities.keys()]).toEqual(["ssid"])
    );
    act(() => result.current.setSeverity("ssid", "info", "Mine"));
    expect(result.current.severities.get("ssid")?.message).toBe("Mine");
    act(() => result.current.clearSeverity());
    expect(result.current.severities.get("ssid")?.message).toBe("Hidden");

    /** The form's store, read by a hook that outlives the schemas'. */
    const control = result.current.form.control;
    unmount();
    expect(
      renderHook(() => useFormSeverity({ control })).result.current.severities
        .size
    ).toBe(0);
  });

  it("settles with an inline schemas object", async () => {
    /** How often the hook rendered. */
    let renders = 0;
    /** The hook's result. */
    const { result } = renderHook(() => {
      renders += 1;
      /** The form. */
      const form = useForm<Values>({
        defaultValues: { ssid: "", channel: 13 },
      });
      return useFormSeverity({
        control: form.control,
        schemas: { warning: schemas.warning },
      });
    });

    await waitFor(() => expect(result.current.severities.size).toBe(1));
    /** The renders once the issue showed. */
    const settled = renders;
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(renders).toBe(settled);
  });

  it("takes the control from the FormProvider", () => {
    /** The form's methods. */
    const { result: form } = renderHook(() => useForm<Values>());
    /** The hook's result. */
    const { result } = renderHook(() => useFormSeverity<Values>(), {
      /**
       * Puts the hook in the form's provider.
       *
       * @param props - The component props.
       * @param props.children - The hook's component.
       * @returns The provider.
       */
      wrapper: ({ children }) => (
        <FormProvider {...form.current}>{children}</FormProvider>
      ),
    });

    act(() => result.current.setSeverity("ssid", "success"));

    expect(result.current.severities.get("ssid")?.severity).toBe("success");
  });
});
