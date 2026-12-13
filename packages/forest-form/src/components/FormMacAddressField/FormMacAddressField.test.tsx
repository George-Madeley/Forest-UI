import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import FormMacAddressField from "./FormMacAddressField";
import formMacAddressFieldClasses, {
  formMacAddressFieldName,
  getFormMacAddressFieldUtilityClass,
} from "./formMacAddressFieldClasses";

/** The form's values. */
interface Values {
  /** The device's MAC address. */
  mac: string;
}

describe("FormMacAddressField", () => {
  it("binds the field and validates it once", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormMacAddressField
          control={control}
          helperText="On the label under the device"
          info={null}
          label="MAC address"
          name="mac"
          onChange={onChange}
        />
      ),
      { defaultValues: { mac: "" } }
    );
    /** The input. */
    const input = screen.getByRole("textbox", { name: "MAC address" });

    await userEvent.type(input, "001a2b");
    await userEvent.tab();
    await act(() => form().trigger());

    expect(onChange).toHaveBeenLastCalledWith(
      expect.anything(),
      form().getValues("mac")
    );
    expect(screen.getAllByText("Enter a valid MAC address")).toHaveLength(1);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(container.querySelector("#mac")).toHaveClass(
      formMacAddressFieldClasses.root
    );
    await expectNoA11yViolations(container);

    await userEvent.type(input, "3c4d5e");
    await act(() => form().trigger());

    expect(form().getFieldState("mac").invalid).toBe(false);
    expect(input).toHaveAccessibleDescription("On the label under the device");
    await expectNoA11yViolations(container);
  });

  it("focuses the input from setFocus", async () => {
    /** The render result and the form. */
    const { form } = renderForm<Values>(
      (control) => (
        <FormMacAddressField
          control={control}
          info={null}
          label="MAC address"
          name="mac"
        />
      ),
      { defaultValues: { mac: "" } }
    );

    act(() => form().setFocus("mac"));

    await waitFor(() =>
      expect(screen.getByRole("textbox", { name: "MAC address" })).toHaveFocus()
    );
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormMacAddressField
        disableController
        info={null}
        label="MAC address"
        name="mac"
      />,
      {
        theme: createTheme({
          components: {
            [formMacAddressFieldName]: {
              defaultProps: { helperText: "Themed" },
            },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormMacAddressFieldUtilityClass("root")).toBe(
      formMacAddressFieldClasses.root
    );
  });
});
