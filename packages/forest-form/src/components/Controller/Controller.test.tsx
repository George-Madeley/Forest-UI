import { createTheme } from "@mui/material/styles";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import { formFieldClasses } from "../FormField";
import Controller, { fieldId, FormFieldController } from "./Controller";
import controllerClasses, {
  controllerName,
  getControllerUtilityClass,
} from "./controllerClasses";

/** The form's values. */
interface Values {
  /** The Wi-Fi settings. */
  wifi: {
    /** The network's name. */
    ssid: string;
  };
}

/**
 * Renders a text input in a `Controller` for `wifi.ssid`.
 *
 * @param props - Extra `Controller` props.
 * @returns The render result and the form.
 */
const renderSsid = (
  props: Partial<Parameters<typeof Controller<Values, "wifi.ssid">>[0]> = {}
) =>
  renderForm<Values>(
    (control) => (
      <Controller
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

describe("Controller", () => {
  it("binds the field and labels and describes the input", async () => {
    /** The render result and the form. */
    const { container, form } = renderSsid();
    /** The input. */
    const input = screen.getByRole("textbox", { name: "SSID" });

    expect(input).toHaveValue("home");
    expect(input).toHaveAccessibleDescription("The network's name");
    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      controllerClasses.root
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

  it("takes default props from the theme", () => {
    renderForm<Values>(
      (control) => (
        <Controller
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
            [controllerName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });
});

describe("FormFieldController", () => {
  it("renders a Controller by default", () => {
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
      controllerClasses.root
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
    expect(input).toHaveAccessibleDescription("Taken");
    expect(container.querySelector("#wifi_ssid")).toHaveClass(
      formFieldClasses.severityError
    );
    await expectNoA11yViolations(container);
  });

  it("generates its utility classes", () => {
    expect(getControllerUtilityClass("root")).toBe(controllerClasses.root);
  });
});
