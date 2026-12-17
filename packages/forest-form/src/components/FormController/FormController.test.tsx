import { createTheme } from "@mui/material/styles";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import { getFormSeverityStore } from "../../utils/formSeverityStore";
import { formFieldClasses } from "../FormField";
import FormController, { fieldId, FormFieldController } from "./FormController";
import formControllerClasses, {
  formControllerName,
  getFormControllerUtilityClass,
} from "./formControllerClasses";

/** The form's values. */
interface Values {
  /** The Wi-Fi settings. */
  wifi: {
    /** The network's name. */
    ssid: string;
  };
}

/**
 * Renders a text input in a `FormController` for `wifi.ssid`.
 *
 * @param props - Extra `FormController` props.
 * @returns The render result and the form.
 */
const renderSsid = (
  props: Partial<Parameters<typeof FormController<Values, "wifi.ssid">>[0]> = {}
) =>
  renderForm<Values>(
    (control) => (
      <FormController
        control={control}
        helperText="The network's name"
        info={null}
        label="SSID"
        name="wifi.ssid"
        render={({ field, ids, describedBy, disabled }) => (
          <input
            {...field}
            aria-describedby={describedBy}
            disabled={disabled}
            id={ids.inputId}
          />
        )}
        rules={{ required: "Enter the SSID" }}
        {...props}
      />
    ),
    { defaultValues: { wifi: { ssid: "home" } } }
  );

describe("fieldId", () => {
  it("replaces each dot with an underscore", () => {
    expect(fieldId("wifi.bands.0")).toBe("wifi_bands_0");
  });
});

describe("FormController", () => {
  it("binds the field and labels and describes the input", async () => {
    /** The render result and the form. */
    const { container, form } = renderSsid();
    /** The input. */
    const input = screen.getByRole("textbox", { name: "SSID" });

    expect(input).toHaveValue("home");
    expect(input).toHaveAccessibleDescription("The network's name");
    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formControllerClasses.root
    );

    await userEvent.type(input, "-5g");

    expect(form().getValues("wifi.ssid")).toBe("home-5g");
    await expectNoA11yViolations(container);
  });

  it("shows an error's message as an error", async () => {
    /** The render result and the form. */
    const { container, form } = renderSsid({ severity: "info" });

    await userEvent.clear(screen.getByRole("textbox", { name: "SSID" }));
    await act(() => form().trigger());

    expect(screen.getByText("Enter the SSID")).toHaveClass(
      "ForestFormHelperText-severityError"
    );
    expect(screen.queryByText("The network's name")).not.toBeInTheDocument();
    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formFieldClasses.severityError
    );
    await expectNoA11yViolations(container);
  });

  it("keeps the severity while there is no error", () => {
    /** The render result. */
    const { container } = renderSsid({ severity: "success" });

    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formFieldClasses.severitySuccess
    );
  });

  it("passes the disabled state down", () => {
    renderSsid({ disabled: true });

    expect(screen.getByRole("textbox", { name: "SSID" })).toBeDisabled();
  });

  it("leaves out aria-describedby without a helper text", () => {
    renderSsid({ helperText: undefined });

    expect(screen.getByRole("textbox", { name: "SSID" })).not.toHaveAttribute(
      "aria-describedby"
    );
  });

  it("uses the id prop", () => {
    /** The render result. */
    const { container } = renderSsid({ id: "ssid" });

    expect(container.querySelector("#ssid")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "SSID" })).toHaveAttribute(
      "id",
      "ssid-input"
    );
  });

  it("marks a changed field and resets it with showDirty", async () => {
    /** The render result and the form. */
    const { container, form } = renderSsid({ showDirty: true });
    /** The input. */
    const input = screen.getByRole("textbox", { name: "SSID" });
    expect(screen.queryByRole("button", { name: "Reset SSID" })).toBeNull();

    await userEvent.type(input, "-5g");
    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formFieldClasses.dirty
    );
    await userEvent.click(screen.getByRole("button", { name: "Reset SSID" }));

    expect(form().getValues("wifi.ssid")).toBe("home");
    expect(form().formState.dirtyFields).toEqual({});
    expect(screen.getByRole("textbox", { name: "SSID" })).toHaveFocus();
    expect(container.querySelector("#wifi_ssid")).not.toHaveClass(
      formFieldClasses.dirty
    );
    await expectNoA11yViolations(container);
  });

  it("remounts the input on reset, for inputs with state of their own", async () => {
    renderSsid({
      showDirty: true,
      /**
       * Renders an uncontrolled input.
       *
       * @param args - The field's render arguments.
       * @param args.field - The binding.
       * @param args.ids - The field's ids.
       * @returns The input.
       */
      render: ({ field, ids }) => (
        <input
          defaultValue={field.value}
          id={ids.inputId}
          name={field.name}
          onChange={(event) => field.onChange(event)}
          ref={field.ref}
        />
      ),
    });

    await userEvent.type(screen.getByRole("textbox"), "-5g");
    await userEvent.click(screen.getByRole("button", { name: "Reset SSID" }));

    expect(screen.getByRole("textbox")).toHaveValue("home");
  });

  it("offers no reset outside the form's FormProvider", async () => {
    /**
     * A form without a `FormProvider`.
     *
     * @returns The form.
     */
    function Form() {
      /** The form's methods. */
      const { control } = useForm<Values>({
        defaultValues: { wifi: { ssid: "home" } },
      });
      return (
        <FormController
          control={control}
          info={null}
          label="SSID"
          name="wifi.ssid"
          render={({ field, ids }) => <input {...field} id={ids.inputId} />}
          showDirty
        />
      );
    }
    /** The render result. */
    const { container } = renderWithProviders(<Form />);

    await userEvent.type(screen.getByRole("textbox"), "-5g");

    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formFieldClasses.dirty
    );
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("takes its severity and message from the form's store", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormController
          control={control}
          helperText="The network's name"
          info={null}
          label="SSID"
          name="wifi.ssid"
          render={({ field, ids, describedBy, error }) => (
            <input
              {...field}
              aria-describedby={describedBy}
              aria-invalid={error}
              id={ids.inputId}
            />
          )}
          rules={{ required: "Enter the SSID" }}
          severity="info"
        />
      ),
      { defaultValues: { wifi: { ssid: "home" } } }
    );
    /** The form's store. */
    const store = getFormSeverityStore(form().control);
    expect(store.getField("wifi.ssid")).toEqual({
      id: "wifi_ssid",
      label: "SSID",
      pathname: "/",
    });
    /** The input. */
    const input = screen.getByRole("textbox", { name: "SSID" });

    act(() =>
      store.set("wifi.ssid", { severity: "warning", message: "Hidden SSID" })
    );
    expect(input).toHaveAccessibleDescription("Warning Hidden SSID");
    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formFieldClasses.severityWarning
    );
    await expectNoA11yViolations(container);

    act(() => store.set("wifi.ssid", { severity: "error" }));
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Error The network's name");

    act(() => store.set("wifi.ssid", { severity: "info", message: "Note" }));
    await userEvent.clear(input);
    await act(() => form().trigger());
    expect(input).toHaveAccessibleDescription("Error Enter the SSID");
    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formFieldClasses.severityError
    );

    act(() => form().setError("wifi.ssid", { type: "required" }));
    expect(input).toHaveAccessibleDescription("Error The network's name");
  });

  it("takes default props from the theme", () => {
    renderForm<Values>(
      (control) => (
        <FormController
          control={control}
          info={null}
          label="SSID"
          name="wifi.ssid"
          render={({ field, ids }) => <input {...field} id={ids.inputId} />}
        />
      ),
      { defaultValues: { wifi: { ssid: "" } } },
      {
        theme: createTheme({
          components: {
            [formControllerName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });
});

describe("FormFieldController", () => {
  it("renders a FormController by default", () => {
    /** The render result. */
    const { container } = renderForm<Values>(
      (control) => (
        <FormFieldController
          control={control}
          info={null}
          label="SSID"
          name="wifi.ssid"
          render={({ field, ids }) => <input {...field} id={ids.inputId} />}
        />
      ),
      { defaultValues: { wifi: { ssid: "home" } } }
    );

    expect(screen.getByRole("textbox", { name: "SSID" })).toHaveValue("home");
    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formControllerClasses.root
    );
  });

  it("takes its state from props with disableController", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormFieldController
        disableController
        disabled
        helperText="Taken"
        info={null}
        label="SSID"
        name="wifi.ssid"
        render={({ field, ids, describedBy, error, disabled }) => (
          <input
            aria-describedby={describedBy}
            aria-invalid={error}
            disabled={disabled}
            id={ids.inputId}
            readOnly
            value={field ? "bound" : "unbound"}
          />
        )}
        severity="error"
      />
    );
    /** The input. */
    const input = screen.getByRole("textbox", { name: "SSID" });

    expect(input).toHaveValue("unbound");
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Error Taken");
    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formFieldClasses.severityError
    );
    await expectNoA11yViolations(container);
  });

  it("takes default props from the theme with disableController", () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormFieldController
        disableController
        info={null}
        label="SSID"
        name="ssid"
        render={({ ids }) => <input id={ids.inputId} />}
      />,
      {
        theme: createTheme({
          components: {
            ForestFormController: { defaultProps: { severity: "warning" } },
          },
        }),
      }
    );

    expect(container.querySelector("#ssid")).toHaveClass(
      formFieldClasses.severityWarning
    );
  });

  it("takes the store's severity with disableController and control", () => {
    /** The render result. */
    const { container, form } = renderForm<{ ssid: string }>((control) => (
      <FormFieldController
        control={control}
        disableController
        helperText="The network's name"
        info={null}
        label="SSID"
        name="ssid"
        render={({ ids, describedBy }) => (
          <input aria-describedby={describedBy} id={ids.inputId} />
        )}
      />
    ));
    act(() =>
      getFormSeverityStore(form().control).set("ssid", {
        severity: "success",
        message: "Saved",
      })
    );

    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "Success Saved"
    );
    expect(container.querySelector("#ssid")).toHaveClass(
      formFieldClasses.severitySuccess
    );
  });

  it("throws with strictFields when its label differs from its definition", () => {
    /** The console's errors, from React's report of the throw. */
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    /** The render result and the form. */
    const { form } = renderForm<Values>((control) => (
      <FormController
        control={control}
        info={null}
        label="SSID"
        name="wifi.ssid"
        render={({ field, ids }) => <input {...field} id={ids.inputId} />}
        strictFields
      />
    ));

    expect(() =>
      act(() =>
        getFormSeverityStore(form().control).setDefinitions({
          "wifi.ssid": { label: "Network name" },
        })
      )
    ).toThrow('"wifi.ssid" is labelled "SSID"');
    error.mockRestore();
  });

  it("generates its utility classes", () => {
    expect(getFormControllerUtilityClass("root")).toBe(
      formControllerClasses.root
    );
  });
});
