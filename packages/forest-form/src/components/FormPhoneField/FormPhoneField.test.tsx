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
import FormPhoneField from "./FormPhoneField";
import formPhoneFieldClasses, {
  formPhoneFieldName,
  getFormPhoneFieldUtilityClass,
} from "./formPhoneFieldClasses";

/** The form's values. */
interface Values {
  /** The contact's number. */
  phone: string;
}

describe("FormPhoneField", () => {
  it("binds the number with a helper text", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormPhoneField
          control={control}
          helperText="For alerts"
          info="Texts go to this number."
          label="Phone"
          name="phone"
          onChange={onChange}
        />
      ),
      { defaultValues: { phone: "" } }
    );
    /** The input. */
    const input = screen.getByRole("textbox", { name: "Phone" });

    await userEvent.type(input, "+33612345678");

    expect(form().getValues("phone")).toBe("+33612345678");
    await userEvent.tab();
    expect(form().getFieldState("phone").isTouched).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(
      expect.anything(),
      "+33612345678"
    );
    expect(input).toHaveAccessibleDescription("For alerts");
    expect(container.querySelector("#phone")).toHaveClass(
      formPhoneFieldClasses.root
    );
    await expectNoA11yViolations(container);
  });

  it("shows a validation error once and focuses from setFocus", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormPhoneField
          control={control}
          info={null}
          label="Phone"
          name="phone"
          rules={{ required: "Enter a number" }}
        />
      ),
      { defaultValues: { phone: "" } }
    );

    await act(() => form().trigger());
    act(() => form().setFocus("phone"));
    /** The input. */
    const input = screen.getByRole("textbox", { name: "Phone" });

    expect(screen.getAllByText("Enter a number")).toHaveLength(1);
    expect(input).toHaveAttribute("aria-invalid", "true");
    await waitFor(() => expect(input).toHaveFocus());
    await expectNoA11yViolations(container);
  });

  it("takes its state from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    renderWithProviders(
      <FormPhoneField
        disableController
        info={null}
        label="Phone"
        name="phone"
        onChange={onChange}
        value=""
      />
    );

    await userEvent.type(screen.getByRole("textbox", { name: "Phone" }), "+4");

    expect(onChange).toHaveBeenCalledWith(expect.anything(), "+4");
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormPhoneField
        disableController
        info={null}
        label="Phone"
        name="phone"
      />,
      {
        theme: createTheme({
          components: {
            [formPhoneFieldName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormPhoneFieldUtilityClass("root")).toBe(
      formPhoneFieldClasses.root
    );
  });
});
